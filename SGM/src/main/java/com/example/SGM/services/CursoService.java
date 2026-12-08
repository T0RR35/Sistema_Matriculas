package com.example.SGM.services;

import java.util.List;
import org.springframework.stereotype.Service;
import com.example.SGM.model.Curso;
import com.example.SGM.repository.CursoRepository;

@Service
public class CursoService {
    private final CursoRepository cursoRepository;

    public CursoService(CursoRepository cursoRepository) {
        this.cursoRepository = cursoRepository;
    }

    public Curso criar(Curso c) {
        return cursoRepository.save(c);
    }

    public List<Curso> listar() {
        return cursoRepository.findAll();
    }

    public Curso buscarPorId(String id) {
        return cursoRepository.findById(id).orElse(null);
    }

    public Curso atualizar(String id, Curso dados) {
        Curso c = cursoRepository.findById(id).orElse(null);
        if (c == null) {
            return null;
        }
        if (dados.getNome() != null) c.setNome(dados.getNome());
        if (dados.getCreditos() > 0) c.setCreditos(dados.getCreditos());
        if (dados.getDisciplinaIds() != null) c.setDisciplinaIds(dados.getDisciplinaIds());
        return cursoRepository.save(c);
    }

    public void deletar(String id) {
        cursoRepository.deleteById(id);
    }
}