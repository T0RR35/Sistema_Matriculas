package com.example.SGM.controller;

import java.util.List;
import org.springframework.web.bind.annotation.*;
import com.example.SGM.model.Disciplina;
import com.example.SGM.services.DisciplinaService;

@RestController
@RequestMapping("/disciplinas")
@CrossOrigin(origins = "*")
public class DisciplinaController {
    private final DisciplinaService disciplinaService;

    public DisciplinaController(DisciplinaService disciplinaService) {
        this.disciplinaService = disciplinaService;
    }

    @PostMapping
    public Disciplina criar(@RequestBody Disciplina d) {
        return disciplinaService.criar(d);
    }

    @GetMapping
    public List<Disciplina> listar() {
        return disciplinaService.listar();
    }

    @GetMapping("/{id}")
    public Disciplina buscar(@PathVariable String id) {
        return disciplinaService.buscarPorId(id);
    }

    @PutMapping("/{id}")
    public Disciplina atualizar(@PathVariable String id, @RequestBody Disciplina d) {
        return disciplinaService.atualizar(id, d);
    }

    @DeleteMapping("/{id}")
    public void deletar(@PathVariable String id) {
        disciplinaService.deletar(id);
    }
}