package com.example.SGM.services;

import java.util.List;
import org.springframework.stereotype.Service;
import com.example.SGM.model.Curriculo;
import com.example.SGM.model.Disciplina;
import com.example.SGM.repository.CurriculoRepository;
import com.example.SGM.repository.DisciplinaRepository;
import com.example.SGM.repository.MatriculaRepository;

@Service
public class CurriculoService {
    private final CurriculoRepository curriculoRepository;
    private final DisciplinaRepository disciplinaRepository;
    private final MatriculaRepository matriculaRepository;

    public CurriculoService(CurriculoRepository curriculoRepository, DisciplinaRepository disciplinaRepository, MatriculaRepository matriculaRepository) {
        this.curriculoRepository = curriculoRepository;
        this.disciplinaRepository = disciplinaRepository;
        this.matriculaRepository = matriculaRepository;
    }

    public Curriculo criar(Curriculo c) {
        return curriculoRepository.save(c);
    }

    public List<Curriculo> listar() {
        return curriculoRepository.findAll();
    }

    public Curriculo buscarPorId(String id) {
        return curriculoRepository.findById(id).orElse(null);
    }

    public Curriculo atualizar(String id, Curriculo dados) {
        Curriculo c = curriculoRepository.findById(id).orElse(null);
        if (c == null) {
            return null;
        }
        if (dados.getSemestre() != null) c.setSemestre(dados.getSemestre());
        if (dados.getSecretariaId() != null) c.setSecretariaId(dados.getSecretariaId());
        if (dados.getDisciplinaIds() != null) c.setDisciplinaIds(dados.getDisciplinaIds());
        c.setPeriodoMatriculaAberto(dados.isPeriodoMatriculaAberto());
        return curriculoRepository.save(c);
    }

    public Curriculo abrirPeriodo(String id) {
        Curriculo c = curriculoRepository.findById(id).orElse(null);
        if (c == null) return null;
        c.setPeriodoMatriculaAberto(true);
        return curriculoRepository.save(c);
    }

    public Curriculo fecharPeriodo(String id) {
        Curriculo c = curriculoRepository.findById(id).orElse(null);
        if (c == null) return null;
        c.setPeriodoMatriculaAberto(false);
        return curriculoRepository.save(c);
    }

    public void fecharPeriodoEChecarDisciplinas(String curriculoId) {
        Curriculo curriculo = curriculoRepository.findById(curriculoId).orElse(null);
        if (curriculo == null) return;
        curriculo.setPeriodoMatriculaAberto(false);
        curriculoRepository.save(curriculo);
        for (String discId : curriculo.getDisciplinaIds()) {
            Disciplina d = disciplinaRepository.findById(discId).orElse(null);
            if (d == null) continue;
            long qtd = matriculaRepository.countByDisciplinaIdAndCurriculoId(discId, curriculoId);
            if (qtd >= 3) {
                d.setAtiva(true);
            } else {
                d.setAtiva(false);
            }
            disciplinaRepository.save(d);
        }
    }

    public void deletar(String id) {
        curriculoRepository.deleteById(id);
    }
}