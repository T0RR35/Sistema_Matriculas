package com.example.SGM.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.example.SGM.model.Disciplina;

public interface DisciplinaRepository extends MongoRepository<Disciplina, String> {
}