package com.example.SGM.model;

import java.util.ArrayList;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "curriculos")
public class Curriculo {

    @Id
    private String id;

    private String semestre;

    private String secretariaId;

    private List<String> disciplinaIds = new ArrayList<>();

    public Curriculo() {
    }

    public Curriculo(String semestre) {
        this.semestre = semestre;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getSemestre() {
        return semestre;
    }

    public void setSemestre(String semestre) {
        this.semestre = semestre;
    }

    public String getSecretariaId() {
        return secretariaId;
    }

    public void setSecretariaId(String secretariaId) {
        this.secretariaId = secretariaId;
    }

    public List<String> getDisciplinaIds() {
        return disciplinaIds;
    }

    public void setDisciplinaIds(List<String> disciplinaIds) {
        this.disciplinaIds = disciplinaIds != null ? disciplinaIds : new ArrayList<>();
    }
}
