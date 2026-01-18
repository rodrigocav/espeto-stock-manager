package com.rodrigo.estoque.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "produtos")
public class Produtos {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nome;
    private String categoria;
    private String tipo; // carne, frango, queijo, etc
    private int quantidade;
    private double preco;
    private LocalDate dataEntrada;

    // Construtores
    public Produtos() {}

    public Produtos(String nome, String categoria, String tipo, int quantidade, double preco, LocalDate dataEntrada) {
        this.nome = nome;
        this.categoria = categoria;
        this.tipo = tipo;
        this.quantidade = quantidade;
        this.preco = preco;
        this.dataEntrada = dataEntrada;
    }

    // Getters e Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNome() {
         return nome;
         }
    public void setNome(String nome) {
         this.nome = nome; 
        }
        public String getCategoria() {
         return categoria; 
        }
        public void setCategoria(String categoria) {
        this.categoria = categoria; 
        }
    public String getTipo() {
         return tipo; 
        }
    public void setTipo(String tipo) {
         this.tipo = tipo; 
        }

    public int getQuantidade() {
         return quantidade;
         }
    public void setQuantidade(int quantidade) {
         this.quantidade = quantidade;
         }

    public double getPreco() {
         return preco;
         }
    public void setPreco(double preco) {
         this.preco = preco;
         }

    public LocalDate getDataEntrada() {
         return dataEntrada;
        }
    public void setDataEntrada(LocalDate dataEntrada) {
         this.dataEntrada = dataEntrada; 
        }
}
