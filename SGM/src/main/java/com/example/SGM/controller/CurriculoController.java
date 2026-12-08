package com.example.SGM.controller;

import java.util.List;
import org.springframework.web.bind.annotation.*;
import com.example.SGM.model.Curriculo;
import com.example.SGM.services.CurriculoService;

@RestController
@RequestMapping("/curriculos")
@CrossOrigin(origins = "*")
public class CurriculoController {
    private final CurriculoService curriculoService;

    public CurriculoController(CurriculoService curriculoService) {
        this.curriculoService = curriculoService;
    }

    @PostMapping
    public Curriculo criar(@RequestBody Curriculo c) {
        return curriculoService.criar(c);
    }

    @GetMapping
    public List<Curriculo> listar() {
        return curriculoService.listar();
    }

    @GetMapping("/{id}")
    public Curriculo buscar(@PathVariable String id) {
        return curriculoService.buscarPorId(id);
    }

    @PutMapping("/{id}")
    public Curriculo atualizar(@PathVariable String id, @RequestBody Curriculo c) {
        return curriculoService.atualizar(id, c);
    }

    @PostMapping("/{id}/abrir-periodo")
    public Curriculo abrirPeriodo(@PathVariable String id) {
        return curriculoService.abrirPeriodo(id);
    }

    @PostMapping("/{id}/fechar-periodo")
    public Curriculo fecharPeriodo(@PathVariable String id) {
        return curriculoService.fecharPeriodo(id);
    }

    @PostMapping("/{id}/encerrar-e-checar")
    public void encerrarEChecar(@PathVariable String id) {
        curriculoService.fecharPeriodoEChecarDisciplinas(id);
    }

    @DeleteMapping("/{id}")
    public void deletar(@PathVariable String id) {
        curriculoService.deletar(id);
    }
}