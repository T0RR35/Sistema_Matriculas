package com.example.SGM.services;

import java.util.List;
import org.springframework.stereotype.Service;
import com.example.SGM.model.Curso;
import com.example.SGM.model.Curriculo;
import com.example.SGM.model.Disciplina;
import com.example.SGM.repository.CursoRepository;
import com.example.SGM.repository.CurriculoRepository;
import com.example.SGM.repository.DisciplinaRepository;

@Service
public class DisciplinaService {
    private final DisciplinaRepository disciplinaRepository;
    private final CursoRepository cursoRepository;
    private final CurriculoRepository curriculoRepository;

    public DisciplinaService(DisciplinaRepository disciplinaRepository, CursoRepository cursoRepository,
            CurriculoRepository curriculoRepository) {
        this.disciplinaRepository = disciplinaRepository;
        this.cursoRepository = cursoRepository;
        this.curriculoRepository = curriculoRepository;
    }

    public Disciplina criar(Disciplina d) {
        if (d.getNome() == null || d.getNome().isBlank()) {
            throw new IllegalArgumentException("Informe o nome da disciplina.");
        }
        if (d.getCodigo() == null || d.getCodigo().isBlank()) {
            throw new IllegalArgumentException("Informe o código da disciplina.");
        }
        Disciplina salva = disciplinaRepository.save(d);
        vincularAoCurso(salva, salva.getCursoId());
        return salva;
    }

    public List<Disciplina> listar() {
        return disciplinaRepository.findAll();
    }

    public Disciplina buscarPorId(String id) {
        return disciplinaRepository.findById(id).orElse(null);
    }

    public Disciplina atualizar(String id, Disciplina dados) {
        Disciplina d = disciplinaRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Disciplina não encontrada."));
        String cursoAnterior = d.getCursoId();
        if (dados.getCodigo() != null) d.setCodigo(dados.getCodigo());
        if (dados.getNome() != null) d.setNome(dados.getNome());
        if (dados.getCreditos() > 0) d.setCreditos(dados.getCreditos());
        d.setAtiva(dados.isAtiva());
        if (dados.getProfessorId() != null) d.setProfessorId(dados.getProfessorId());
        if (dados.getCursoId() != null) d.setCursoId(dados.getCursoId());
        Disciplina salva = disciplinaRepository.save(d);

        if (cursoAnterior != null && !cursoAnterior.equals(salva.getCursoId())) {
            desvincularDoCurso(salva.getId(), cursoAnterior);
        }
        vincularAoCurso(salva, salva.getCursoId());
        return salva;
    }

    public void deletar(String id) {
        for (Curso curso : cursoRepository.findAll()) {
            if (curso.getDisciplinaIds().remove(id)) {
                cursoRepository.save(curso);
            }
        }
        for (Curriculo curriculo : curriculoRepository.findAll()) {
            if (curriculo.getDisciplinaIds().remove(id)) {
                curriculoRepository.save(curriculo);
            }
        }
        disciplinaRepository.deleteById(id);
    }

    private void vincularAoCurso(Disciplina disciplina, String cursoId) {
        if (cursoId == null || cursoId.isBlank()) return;
        cursoRepository.findById(cursoId).ifPresent(curso -> {
            if (!curso.getDisciplinaIds().contains(disciplina.getId())) {
                curso.getDisciplinaIds().add(disciplina.getId());
                cursoRepository.save(curso);
            }
        });
    }

    private void desvincularDoCurso(String disciplinaId, String cursoId) {
        cursoRepository.findById(cursoId).ifPresent(curso -> {
            if (curso.getDisciplinaIds().remove(disciplinaId)) {
                cursoRepository.save(curso);
            }
        });
    }
}
