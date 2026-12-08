package com.example.SGM.services;

import java.time.LocalDateTime;
import java.util.List;
import org.springframework.stereotype.Service;
import com.example.SGM.model.Curriculo;
import com.example.SGM.model.Disciplina;
import com.example.SGM.model.Matricula;
import com.example.SGM.repository.CurriculoRepository;
import com.example.SGM.repository.DisciplinaRepository;
import com.example.SGM.repository.MatriculaRepository;

@Service
public class MatriculaService {
    private static final int MAX_ALUNOS_POR_DISCIPLINA = 60;
    private static final int MAX_OBRIGATORIAS = 4;
    private static final int MAX_OPTATIVAS = 2;

    private final MatriculaRepository matriculaRepository;
    private final DisciplinaRepository disciplinaRepository;
    private final CurriculoRepository curriculoRepository;

    public MatriculaService(MatriculaRepository matriculaRepository, DisciplinaRepository disciplinaRepository, CurriculoRepository curriculoRepository) {
        this.matriculaRepository = matriculaRepository;
        this.disciplinaRepository = disciplinaRepository;
        this.curriculoRepository = curriculoRepository;
    }

    public Matricula matricular(String alunoId, String disciplinaId, String curriculoId, boolean obrigatoria) {
        Curriculo curriculo = curriculoRepository.findById(curriculoId).orElse(null);
        if (curriculo == null) {
            return null;
        }
        if (!curriculo.isPeriodoMatriculaAberto()) {
            return null;
        }
        Disciplina disc = disciplinaRepository.findById(disciplinaId).orElse(null);
        if (disc == null) {
            return null;
        }
        if (!curriculo.getDisciplinaIds().contains(disciplinaId)) {
            return null;
        }

        long countDisc = matriculaRepository.countByDisciplinaIdAndCurriculoId(disciplinaId, curriculoId);
        if (countDisc >= MAX_ALUNOS_POR_DISCIPLINA) {
            return null;
        }

        long countObrig = matriculaRepository.countByAlunoIdAndCurriculoIdAndObrigatoria(alunoId, curriculoId, true);
        long countOpt = matriculaRepository.countByAlunoIdAndCurriculoIdAndObrigatoria(alunoId, curriculoId, false);
        if (obrigatoria && countObrig >= MAX_OBRIGATORIAS) {
            return null;
        }
        if (!obrigatoria && countOpt >= MAX_OPTATIVAS) {
            return null;
        }

        boolean jaMatriculado = matriculaRepository.findByAlunoIdAndCurriculoId(alunoId, curriculoId)
                .stream()
                .anyMatch(m -> m.getDisciplinaId().equals(disciplinaId));
        if (jaMatriculado) {
            return null;
        }

        Matricula mat = new Matricula();
        mat.setAlunoId(alunoId);
        mat.setDisciplinaId(disciplinaId);
        mat.setCurriculoId(curriculoId);
        mat.setObrigatoria(obrigatoria);
        mat.setData(LocalDateTime.now());
        mat.setSituacao("ATIVA");
        Matricula saved = matriculaRepository.save(mat);
        disc.getMatriculaIds().add(saved.getId());
        disciplinaRepository.save(disc);
        return saved;
    }

    public boolean cancelar(String matriculaId, String curriculoId) {
        Curriculo curriculo = curriculoRepository.findById(curriculoId).orElse(null);
        if (curriculo == null) return false;
        if (!curriculo.isPeriodoMatriculaAberto()) return false;
        Matricula m = matriculaRepository.findById(matriculaId).orElse(null);
        if (m == null) return false;
        if (m.getCurriculoId() != null && !m.getCurriculoId().equals(curriculoId)) return false;
        Disciplina disc = disciplinaRepository.findById(m.getDisciplinaId()).orElse(null);
        if (disc != null) {
            disc.getMatriculaIds().remove(matriculaId);
            disciplinaRepository.save(disc);
        }
        matriculaRepository.deleteById(matriculaId);
        return true;
    }

    public List<Matricula> listarPorAluno(String alunoId) {
        return matriculaRepository.findByAlunoId(alunoId);
    }

    public List<Matricula> listarPorAluno(String alunoId, String curriculoId) {
        if (curriculoId == null || curriculoId.isBlank()) {
            return listarPorAluno(alunoId);
        }
        return matriculaRepository.findByAlunoIdAndCurriculoId(alunoId, curriculoId);
    }

    public List<Matricula> listarPorCurriculo(String curriculoId) {
        return matriculaRepository.findByCurriculoId(curriculoId);
    }

    public List<Matricula> listarPorDisciplina(String disciplinaId) {
        return matriculaRepository.findByDisciplinaId(disciplinaId);
    }

    public String finalizarMatriculasAluno(String alunoId, String curriculoId) {
        List<Matricula> mats = matriculaRepository.findByAlunoIdAndCurriculoId(alunoId, curriculoId);
        StringBuilder sb = new StringBuilder();
        sb.append("NOTIFICAR COBRANCA: aluno=").append(alunoId).append(" disciplinas=[");
        boolean first = true;
        for (Matricula m : mats) {
            if (!first) sb.append(",");
            sb.append(m.getDisciplinaId());
            first = false;
        }
        sb.append("]");
        System.out.println(sb.toString());
        return "Sistema de cobranças notificado para " + mats.size() + " disciplina(s).";
    }
}
