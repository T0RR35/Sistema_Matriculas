package com.example.SGM.repository;

import java.util.List;
import org.springframework.data.mongodb.repository.MongoRepository;
import com.example.SGM.model.Matricula;

public interface MatriculaRepository extends MongoRepository<Matricula, String> {
    List<Matricula> findByAlunoId(String alunoId);
    List<Matricula> findByDisciplinaId(String disciplinaId);
}