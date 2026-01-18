// URL da API do backend
const apiUrl = "http://localhost:8080/api/espetos";

// Seleciona elementos do DOM
const tabelaCorpo = document.getElementById("tabelaCorpo");
const formEspeto = document.getElementById("formEspeto");

// Variável global para controlar edição
let editId = null;

/* =========================
   Função: listar todos os espetos
========================= */
async function listarEspetos() {
  try {
    const res = await fetch(apiUrl);
    const espetos = await res.json();

    // Limpa a tabela antes de preencher
    tabelaCorpo.innerHTML = "";

    espetos.forEach(e => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${e.nome}</td>
        <td>${e.tipo}</td>
        <td>${e.quantidade}</td>
        <td>${e.preco.toFixed(2)}</td>
        <td>${e.categoria}</td>
        <td>
          <button class="edit" onclick="editarEspeto(${e.id})">Editar</button>
          <button class="delete" onclick="deletarEspeto(${e.id})">Excluir</button>
        </td>
      `;
      tabelaCorpo.appendChild(tr);
    });
  } catch (error) {
    mostrarMensagem("Erro ao listar espetos", "erro");
    console.error(error);
  }
}

/* =========================
   Função: adicionar ou atualizar espeto
========================= */
formEspeto.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Pega os valores do formulário
  const nome = formEspeto.nome.value.trim();
  const tipo = formEspeto.tipo.value.trim();
  const quantidade = parseInt(formEspeto.quantidade.value);
  const preco = parseFloat(formEspeto.preco.value);
  const categoria = formEspeto.categoria.value;

  // ===== Validações =====
  if (!nome || !tipo) {
    mostrarMensagem("Preencha nome e tipo.", "erro");
    return;
  }

  if (isNaN(quantidade) || quantidade < 0 || !Number.isInteger(quantidade)) {
    mostrarMensagem("Quantidade deve ser um número inteiro positivo.", "erro");
    return;
  }

  if (isNaN(preco) || preco < 0) {
    mostrarMensagem("Preço deve ser um número positivo.", "erro");
    return;
  }

  if (!categoria) {
    mostrarMensagem("Escolha uma categoria: Compra ou Venda.", "erro");
    return;
  }

  // ===== Verifica estoque se for venda =====
  if (categoria === "Venda") {
    try {
      const res = await fetch(apiUrl);
      const espetos = await res.json();

      // Calcula estoque disponível para este produto e tipo
      const estoqueDisponivel = espetos
        .filter(e => e.nome === nome && e.tipo === tipo)
        .reduce((total, e) => {
          if (e.categoria === "Compra") return total + e.quantidade;
          if (e.categoria === "Venda") return total - e.quantidade;
          return total;
        }, 0);

      if (quantidade > estoqueDisponivel) {
        mostrarMensagem(`Estoque insuficiente! Disponível: ${estoqueDisponivel}`, "erro");
        return;
      }
    } catch (error) {
      mostrarMensagem("Erro ao verificar estoque", "erro");
      console.error(error);
      return;
    }
  }

  // Cria objeto do espeto
  const espeto = {
    nome,
    tipo,
    quantidade,
    preco,
    categoria,
    dataEntrada: new Date().toISOString().split("T")[0]
  };

  try {
    if (editId) {
      // Atualizar espeto existente
      await fetch(`${apiUrl}/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(espeto)
      });
      mostrarMensagem("Espeto atualizado com sucesso!");
      editId = null;
    } else {
      // Criar novo espeto
      await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(espeto)
      });
      mostrarMensagem("Espeto adicionado com sucesso!");
    }

    // Limpa o formulário
    formEspeto.reset();
    // Atualiza a tabela
    listarEspetos();

  } catch (error) {
    mostrarMensagem("Erro ao salvar espeto", "erro");
    console.error(error);
  }
});

// Botão Relatório
const btnRelatorio = document.getElementById("btnRelatorio");

btnRelatorio.addEventListener("click", async () => {
  try {
    const res = await fetch(apiUrl);
    const espetos = await res.json();

    let totalQuantidadeEstoque = 0;
    let totalCompras = 0;
    let totalQuantidadeVendas = 0;
    let totalVendas = 0;
    let totalQuantidadeCompras = 0;

    espetos.forEach(e => {
      if (e.categoria === "Compra") {
        totalQuantidadeCompras += e.quantidade;
        totalQuantidadeEstoque += e.quantidade;
        totalCompras += e.quantidade * e.preco;
      } else if (e.categoria === "Venda") {
        totalQuantidadeEstoque -= e.quantidade;
        totalQuantidadeVendas += e.quantidade;
        totalVendas += e.quantidade * e.preco;
      }
    });

    const totalFinal = totalVendas - totalCompras;

    const mensagem = `
📊 Relatório do Estoque:
- Valor total de compras: R$ ${totalCompras.toFixed(2)}
- Total de produtos comprados: ${totalQuantidadeCompras}

- Valor total de vendas: R$ ${totalVendas.toFixed(2)}
- Total de produtos vendidos: ${totalQuantidadeVendas}

- Total Final (Vendas - Compras): R$ ${totalFinal.toFixed(2)}
- Total de produtos em estoque: ${totalQuantidadeEstoque}

    `;

    alert(mensagem);

  } catch (error) {
    mostrarMensagem("Erro ao gerar relatório", "erro");
    console.error(error);
  }
});

/* =========================
   Função: deletar espeto
========================= */
async function deletarEspeto(id) {
  if (!confirm("Deseja realmente excluir este espeto?")) return;

  try {
    await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
    mostrarMensagem("Espeto excluído com sucesso!");
    listarEspetos();
  } catch (error) {
    mostrarMensagem("Erro ao excluir espeto", "erro");
    console.error(error);
  }
}

/* =========================
   Função: editar espeto
========================= */
async function editarEspeto(id) {
  try {
    const res = await fetch(`${apiUrl}/${id}`);
    const e = await res.json();

    formEspeto.nome.value = e.nome;
    formEspeto.tipo.value = e.tipo;
    formEspeto.quantidade.value = e.quantidade;
    formEspeto.preco.value = e.preco;
    formEspeto.categoria.value = e.categoria;

    editId = id;
  } catch (error) {
    mostrarMensagem("Erro ao carregar espeto", "erro");
    console.error(error);
  }
}

/* =========================
   Função: mostrar mensagem temporária
========================= */
function mostrarMensagem(texto, tipo = "sucesso") {
  const div = document.createElement("div");
  div.classList.add("mensagem", tipo);
  div.innerText = texto;
  document.body.appendChild(div);

  setTimeout(() => div.remove(), 3000);
}

// Inicializa a lista ao carregar a página
listarEspetos();
