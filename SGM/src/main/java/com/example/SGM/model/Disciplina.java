package com.example.SGM.model;

import java.util.ArrayList;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "disciplinas")
public class Disciplina {

    @Id
    private String id;

    private String codigo;

    private String nome;

    private int creditos;

    private boolean ativa;

    private String professorId;

    private String cursoId;

    private List<String> curriculoIds = new ArrayList<>();

    private List<String> matriculaIds = new ArrayList<>();

    public Disciplina() {
    }

    public Disciplina(String codigo, String nome, int creditos, boolean ativa) {
        this.codigo = codigo;
        this.nome = nome;
        this.creditos = creditos;
        this.ativa = ativa;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getCodigo() {
        return codigo;
    }

    public void setCodigo(String codigo) {
        this.codigo = codigo;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public int getCreditos() {
        return creditos;
    }

    public void setCreditos(int creditos) {
        this.creditos = creditos;
    }

    public boolean isAtiva() {
        return ativa;
    }

    public void setAtiva(boolean ativa) {
        this.ativa = ativa;
    }

    public String getProfessorId() {
        return professorId;
    }

    public void setProfessorId(String professorId) {
        this.professorId = professorId;
    }

    public String getCursoId() {
        return cursoId;
    }

    public void setCursoId(String cursoId) {
        this.cursoId = cursoId;
    }

    public List<String> getCurriculoIds() {
        return curriculoIds;
    }

    public void setCurriculoIds(List<String> curriculoIds) {
        this.curriculoIds = curriculoIds != null ? curriculoIds : new ArrayList<>();
    }

    public List<String> getMatriculaIds() {
        return matriculaIds;
    }

    public void setMatriculaIds(List<String> matriculaIds) {
        this.matriculaIds = matriculaIds != null ? matriculaIds : new ArrayList<>();
    }
}
