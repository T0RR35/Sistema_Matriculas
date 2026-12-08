package com.example.SGM.model;

import java.util.ArrayList;
import java.util.List;

public class Professor extends Usuario {

    private String departamento;

    private List<String> disciplinaIds = new ArrayList<>();

    public Professor() {
    }

    public Professor(String nome, String login, String senha, String departamento) {
        super(nome, login, senha);
        this.departamento = departamento;
    }

    public String getDepartamento() {
        return departamento;
    }

    public void setDepartamento(String departamento) {
        this.departamento = departamento;
    }

    public List<String> getDisciplinaIds() {
        return disciplinaIds;
    }

    public void setDisciplinaIds(List<String> disciplinaIds) {
        this.disciplinaIds = disciplinaIds != null ? disciplinaIds : new ArrayList<>();
    }
}
