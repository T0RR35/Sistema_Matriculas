package com.example.SGM.services;

import java.util.List;
import org.springframework.stereotype.Service;
import com.example.SGM.model.Curriculo;
import com.example.SGM.repository.CurriculoRepository;

@Service
public class CurriculoService {
    private final CurriculoRepository curriculoRepository;

    public CurriculoService(CurriculoRepository curriculoRepository) {
        this.curriculoRepository = curriculoRepository;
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

    public void deletar(String id) {
        curriculoRepository.deleteById(id);
    }
}