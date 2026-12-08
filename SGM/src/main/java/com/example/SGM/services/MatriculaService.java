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
        List<Matricula> todas = matriculaRepository.findAll();
        int countDisc = 0;
        for (Matricula m : todas) {
            if (m.getDisciplinaId().equals(disciplinaId)) {
                countDisc++;
            }
        }
        if (countDisc >= 60) {
            return null;
        }
        int countObrig = 0;
        int countOpt = 0;
        for (Matricula m : todas) {
            if (m.getAlunoId().equals(alunoId)) {
                if (curriculo.getDisciplinaIds().contains(m.getDisciplinaId())) {
                    if (m.isObrigatoria()) countObrig++;
                    else countOpt++;
                }
            }
        }
        if (obrigatoria && countObrig >= 4) {
            return null;
        }
        if (!obrigatoria && countOpt >= 2) {
            return null;
        }
        for (Matricula m : todas) {
            if (m.getAlunoId().equals(alunoId) && m.getDisciplinaId().equals(disciplinaId)) {
                return null;
            }
        }
        Matricula mat = new Matricula();
        mat.setAlunoId(alunoId);
        mat.setDisciplinaId(disciplinaId);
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

    public List<Matricula> listarPorDisciplina(String disciplinaId) {
        return matriculaRepository.findByDisciplinaId(disciplinaId);
    }

    public void finalizarMatriculasAluno(String alunoId, String curriculoId) {
        List<Matricula> mats = matriculaRepository.findByAlunoId(alunoId);
        StringBuilder sb = new StringBuilder();
        sb.append("NOTIFICAR COBRANCA: aluno=").append(alunoId).append(" disciplinas=[");
        boolean first = true;
        for (Matricula m : mats) {
            if (curriculoRepository.findById(curriculoId).isPresent()) {
                Curriculo c = curriculoRepository.findById(curriculoId).get();
                if (c.getDisciplinaIds().contains(m.getDisciplinaId())) {
                    if (!first) sb.append(",");
                    sb.append(m.getDisciplinaId());
                    first = false;
                }
            }
        }
        sb.append("]");
        System.out.println(sb.toString());
    }

    public void fecharPeriodoEChecarDisciplinas(String curriculoId) {
        Curriculo curriculo = curriculoRepository.findById(curriculoId).orElse(null);
        if (curriculo == null) return;
        curriculo.setPeriodoMatriculaAberto(false);
        curriculoRepository.save(curriculo);
        for (String discId : curriculo.getDisciplinaIds()) {
            Disciplina d = disciplinaRepository.findById(discId).orElse(null);
            if (d == null) continue;
            int qtd = d.getMatriculaIds().size();
            if (qtd >= 3) {
                d.setAtiva(true);
            } else {
                d.setAtiva(false);
            }
            disciplinaRepository.save(d);
        }
    }
}