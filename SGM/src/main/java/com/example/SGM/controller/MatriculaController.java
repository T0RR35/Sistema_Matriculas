package com.example.SGM.controller;

import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.*;
import com.example.SGM.model.Matricula;
import com.example.SGM.services.MatriculaService;

@RestController
@RequestMapping("/matriculas")
@CrossOrigin(origins = "*")
public class MatriculaController {
    private final MatriculaService matriculaService;

    public MatriculaController(MatriculaService matriculaService) {
        this.matriculaService = matriculaService;
    }

    @PostMapping
    public Matricula matricular(@RequestBody Map<String, Object> body) {
        String alunoId = (String) body.get("alunoId");
        String disciplinaId = (String) body.get("disciplinaId");
        String curriculoId = (String) body.get("curriculoId");
        boolean obrigatoria = true;
        if (body.get("obrigatoria") != null) {
            obrigatoria = (Boolean) body.get("obrigatoria");
        }
        return matriculaService.matricular(alunoId, disciplinaId, curriculoId, obrigatoria);
    }

    @DeleteMapping("/{id}")
    public void cancelar(@PathVariable String id, @RequestParam String curriculoId) {
        matriculaService.cancelar(id, curriculoId);
    }

    @GetMapping("/aluno/{alunoId}")
    public List<Matricula> listarPorAluno(@PathVariable String alunoId,
            @RequestParam(required = false) String curriculoId) {
        return matriculaService.listarPorAluno(alunoId, curriculoId);
    }

    @GetMapping("/curriculo/{curriculoId}")
    public List<Matricula> listarPorCurriculo(@PathVariable String curriculoId) {
        return matriculaService.listarPorCurriculo(curriculoId);
    }

    @GetMapping("/disciplina/{disciplinaId}")
    public List<Matricula> listarPorDisciplina(@PathVariable String disciplinaId) {
        return matriculaService.listarPorDisciplina(disciplinaId);
    }

    @PostMapping("/finalizar")
    public String finalizar(@RequestBody Map<String, String> body) {
        String alunoId = body.get("alunoId");
        String curriculoId = body.get("curriculoId");
        return matriculaService.finalizarMatriculasAluno(alunoId, curriculoId);
    }
}