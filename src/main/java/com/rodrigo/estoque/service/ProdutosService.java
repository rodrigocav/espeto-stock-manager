package com.rodrigo.estoque.service;

import com.rodrigo.estoque.entity.Produtos;
import com.rodrigo.estoque.repository.EspetoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProdutosService {

    @Autowired
    private EspetoRepository repository;

    // Listar todos
    public List<Produtos> listarTodos() {
        return repository.findAll();
    }

    // Buscar por ID
    public Optional<Produtos> buscarPorId(Long id) {
        return repository.findById(id);
    }

    // Salvar novo espeto
    public Produtos salvar(Produtos produtos) {
        return repository.save(produtos);
    }

    // Atualizar espeto
    public Produtos atualizar(Produtos produtos) {
        return repository.save(produtos);
    }

    // Deletar espeto
    public void deletar(Long id) {
        repository.deleteById(id);
    }
}
