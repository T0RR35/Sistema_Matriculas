package com.example.SGM.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.example.SGM.model.Curso;

public interface CursoRepository extends MongoRepository<Curso, String> {
}