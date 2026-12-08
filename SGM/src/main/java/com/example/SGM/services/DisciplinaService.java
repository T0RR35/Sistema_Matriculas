package com.example.SGM.services;

import java.util.List;
import org.springframework.stereotype.Service;
import com.example.SGM.model.Disciplina;
import com.example.SGM.repository.DisciplinaRepository;

@Service
public class DisciplinaService {
    private final DisciplinaRepository disciplinaRepository;

    public DisciplinaService(DisciplinaRepository disciplinaRepository) {
        this.disciplinaRepository = disciplinaRepository;
    }

    public Disciplina criar(Disciplina d) {
        return disciplinaRepository.save(d);
    }

    public List<Disciplina> listar() {
        return disciplinaRepository.findAll();
    }

    public Disciplina buscarPorId(String id) {
        return disciplinaRepository.findById(id).orElse(null);
    }

    public Disciplina atualizar(String id, Disciplina dados) {
        Disciplina d = disciplinaRepository.findById(id).orElse(null);
        if (d == null) {
            return null;
        }
        if (dados.getCodigo() != null) d.setCodigo(dados.getCodigo());
        if (dados.getNome() != null) d.setNome(dados.getNome());
        if (dados.getCreditos() > 0) d.setCreditos(dados.getCreditos());
        d.setAtiva(dados.isAtiva());
        if (dados.getProfessorId() != null) d.setProfessorId(dados.getProfessorId());
        if (dados.getCursoId() != null) d.setCursoId(dados.getCursoId());
        return disciplinaRepository.save(d);
    }

    public void deletar(String id) {
        disciplinaRepository.deleteById(id);
    }
}