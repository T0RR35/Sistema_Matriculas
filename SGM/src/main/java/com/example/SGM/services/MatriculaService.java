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
        if (alunoId == null || alunoId.isBlank() || disciplinaId == null || disciplinaId.isBlank()
                || curriculoId == null || curriculoId.isBlank()) {
            throw new IllegalArgumentException("Informe o aluno, a disciplina e o currículo.");
        }
        Curriculo curriculo = curriculoRepository.findById(curriculoId)
                .orElseThrow(() -> new IllegalArgumentException("Currículo não encontrado."));
        if (!curriculo.isPeriodoMatriculaAberto()) {
            throw new IllegalArgumentException("O período de matrículas está fechado para este currículo.");
        }
        Disciplina disc = disciplinaRepository.findById(disciplinaId)
                .orElseThrow(() -> new IllegalArgumentException("Disciplina não encontrada."));
        if (!curriculo.getDisciplinaIds().contains(disciplinaId)) {
            throw new IllegalArgumentException("Esta disciplina não faz parte do currículo selecionado.");
        }

        long countDisc = matriculaRepository.countByDisciplinaIdAndCurriculoId(disciplinaId, curriculoId);
        if (countDisc >= MAX_ALUNOS_POR_DISCIPLINA) {
            throw new IllegalArgumentException("A disciplina já atingiu o limite de 60 alunos matriculados.");
        }

        long countObrig = matriculaRepository.countByAlunoIdAndCurriculoIdAndObrigatoria(alunoId, curriculoId, true);
        long countOpt = matriculaRepository.countByAlunoIdAndCurriculoIdAndObrigatoria(alunoId, curriculoId, false);
        if (obrigatoria && countObrig >= MAX_OBRIGATORIAS) {
            throw new IllegalArgumentException("Limite de 4 disciplinas obrigatórias atingido neste semestre.");
        }
        if (!obrigatoria && countOpt >= MAX_OPTATIVAS) {
            throw new IllegalArgumentException("Limite de 2 disciplinas optativas atingido neste semestre.");
        }

        boolean jaMatriculado = matriculaRepository.findByAlunoIdAndCurriculoId(alunoId, curriculoId)
                .stream()
                .anyMatch(m -> m.getDisciplinaId().equals(disciplinaId));
        if (jaMatriculado) {
            throw new IllegalArgumentException("O aluno já está matriculado nesta disciplina.");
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

    public void cancelar(String matriculaId, String curriculoId) {
        Curriculo curriculo = curriculoRepository.findById(curriculoId)
                .orElseThrow(() -> new IllegalArgumentException("Currículo não encontrado."));
        if (!curriculo.isPeriodoMatriculaAberto()) {
            throw new IllegalArgumentException("O período de matrículas está fechado; não é possível cancelar.");
        }
        Matricula m = matriculaRepository.findById(matriculaId)
                .orElseThrow(() -> new IllegalArgumentException("Matrícula não encontrada."));
        if (m.getCurriculoId() != null && !m.getCurriculoId().equals(curriculoId)) {
            throw new IllegalArgumentException("Esta matrícula pertence a outro currículo.");
        }
        Disciplina disc = disciplinaRepository.findById(m.getDisciplinaId()).orElse(null);
        if (disc != null) {
            disc.getMatriculaIds().remove(matriculaId);
            disciplinaRepository.save(disc);
        }
        matriculaRepository.deleteById(matriculaId);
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
        if (mats.isEmpty()) {
            throw new IllegalArgumentException("Nenhuma matrícula encontrada para envio ao sistema de cobranças.");
        }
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
