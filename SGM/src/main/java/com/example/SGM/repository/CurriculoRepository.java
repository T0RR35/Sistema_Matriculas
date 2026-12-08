package com.example.SGM.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.example.SGM.model.Curriculo;

public interface CurriculoRepository extends MongoRepository<Curriculo, String> {
}