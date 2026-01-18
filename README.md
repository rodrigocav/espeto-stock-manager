# 🍢 Smart Espeto - Gestão de Estoque

O **Smart Espeto** é um sistema de controle de estoque mobile-first, desenvolvido para facilitar a gestão de pequenos negócios de espetinhos. O objetivo é permitir que o vendedor controle a entrada e saída de produtos de forma rápida e intuitiva diretamente pelo celular.

---

## 🚀 Tecnologias Utilizadas

Este projeto foi construído utilizando uma arquitetura moderna dividida entre:

* **Backend:** Java com Spring Boot 3+ e Maven.
* **Frontend:** React com Tailwind CSS (otimizado para dispositivos móveis).
* **Banco de Dados:** PostgreSQL (Produção) / H2 Database (Desenvolvimento).
* **Documentação da API:** Swagger/OpenAPI.

---

## 📋 Funcionalidades Principais

* **CRUD Completo:** Cadastro, listagem, edição e exclusão de espetos.
* **Controle de Estoque:** Botões de incremento e decremento rápido (+ / -).
* **Filtro por Categoria:** Carne, Frango, Queijos, Doces, etc.
* **Alertas:** Sinalização visual para produtos com estoque baixo.
* **Precificação:** Cálculo automático de valor total em estoque.

---

## 📁 Estrutura do Projeto

O repositório está organizado da seguinte forma:

```text
/
├── backend/       # Código fonte da API em Java (Spring Boot)
├── frontend/      # Código fonte da interface em React
├── .gitignore     # Regras de exclusão do Git
└── README.md      # Documentação do projeto


⚙️ Como Executar o Projeto
1. Backend (Java)
Certifique-se de ter o JDK 17+ instalado.

Entre na pasta: cd backend

Instale as dependências: mvn clean install

Rode a aplicação: mvn spring-boot:run A API estará disponível em http://localhost:8080

2. Frontend (React)
Certifique-se de ter o Node.js instalado.

Entre na pasta: cd frontend

Instale as dependências: npm install

Inicie o servidor: npm start A interface abrirá em http://localhost:3000

📝 Licença
Este projeto está sob a licença MIT. Sinta-se livre para usar e modificar.

Desenvolvido por Rodrigo Cavicchioli 🚀