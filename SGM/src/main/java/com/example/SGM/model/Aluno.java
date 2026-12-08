package com.example.SGM.model;

import java.util.ArrayList;
import java.util.List;

public class Aluno extends Usuario {

    private String ra;

    private List<String> matriculaIds = new ArrayList<>();

    public Aluno() {
    }

    public Aluno(String nome, String login, String senha, String ra) {
        super(nome, login, senha);
        this.ra = ra;
    }

    public String getRa() {
        return ra;
    }

    public void setRa(String ra) {
        this.ra = ra;
    }

    public List<String> getMatriculaIds() {
        return matriculaIds;
    }

    public void setMatriculaIds(List<String> matriculaIds) {
        this.matriculaIds = matriculaIds != null ? matriculaIds : new ArrayList<>();
    }
}
