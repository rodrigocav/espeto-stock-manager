package com.rodrigo.estoque.repository;

import com.rodrigo.estoque.entity.Produtos;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EspetoRepository extends JpaRepository<Produtos, Long> {
    // JpaRepository já fornece métodos CRUD prontos:
    // findAll(), findById(), save(), deleteById(), etc
}
