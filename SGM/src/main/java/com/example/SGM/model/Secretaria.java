package com.example.SGM.model;

import java.util.ArrayList;
import java.util.List;

public class Secretaria extends Usuario {

    private List<String> curriculoIds = new ArrayList<>();

    public Secretaria() {
    }

    public Secretaria(String nome, String login, String senha) {
        super(nome, login, senha);
    }

    public List<String> getCurriculoIds() {
        return curriculoIds;
    }

    public void setCurriculoIds(List<String> curriculoIds) {
        this.curriculoIds = curriculoIds != null ? curriculoIds : new ArrayList<>();
    }
}
