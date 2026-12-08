package com.example.SGM.controller;

import java.util.List;
import org.springframework.web.bind.annotation.*;
import com.example.SGM.model.Curso;
import com.example.SGM.services.CursoService;

@RestController
@RequestMapping("/cursos")
@CrossOrigin(origins = "*")
public class CursoController {
    private final CursoService cursoService;

    public CursoController(CursoService cursoService) {
        this.cursoService = cursoService;
    }

    @PostMapping
    public Curso criar(@RequestBody Curso c) {
        return cursoService.criar(c);
    }

    @GetMapping
    public List<Curso> listar() {
        return cursoService.listar();
    }

    @GetMapping("/{id}")
    public Curso buscar(@PathVariable String id) {
        return cursoService.buscarPorId(id);
    }

    @PutMapping("/{id}")
    public Curso atualizar(@PathVariable String id, @RequestBody Curso c) {
        return cursoService.atualizar(id, c);
    }

    @DeleteMapping("/{id}")
    public void deletar(@PathVariable String id) {
        cursoService.deletar(id);
    }
}