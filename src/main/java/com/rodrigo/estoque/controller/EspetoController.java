package com.rodrigo.estoque.controller;

import com.rodrigo.estoque.entity.Produtos;
import com.rodrigo.estoque.service.ProdutosService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/espetos")
public class EspetoController {

    @Autowired
    private ProdutosService service;

    // Listar todos
    @GetMapping
    public List<Produtos> listarTodos() {
        return service.listarTodos();
    }

    // Buscar por ID
    @GetMapping("/{id}")
    public ResponseEntity<Produtos> buscarPorId(@PathVariable Long id) {
        return service.buscarPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Criar novo espeto
    @PostMapping
    public Produtos criar(@RequestBody Produtos produtos) {
        return service.salvar(produtos);
    }

    // Atualizar espeto
    @PutMapping("/{id}")
    public ResponseEntity<Produtos> atualizar(@PathVariable Long id, @RequestBody Produtos produtos) {
        return service.buscarPorId(id)
                .map(e -> {
                    produtos.setId(id);
                    return ResponseEntity.ok(service.atualizar(produtos));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // Deletar espeto
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        return service.buscarPorId(id)
                .map(e -> {
                    service.deletar(id);
                    return ResponseEntity.ok().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
