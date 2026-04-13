// 1. CONFIGURAÇÃO DO BANCO DE DADOS
const supabaseUrl = "https://agvdlhtwsbrekuomfdsz.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFndmRsaHR3c2JyZWt1b21mZHN6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQyNzEzMjcsImV4cCI6MjA4OTg0NzMyN30.NGs9en4TcJvBTPmf7Rlp1tUBf0qC74azyPyqbJis2s0";
const banco = window.supabase.createClient(supabaseUrl, supabaseKey);
// Tenta carregar o carrinho salvo no navegador, ou começa um vazio []
let carrinho = JSON.parse(localStorage.getItem("meu_carrinho")) || [];
// 2. FUNÇÃO PARA BUSCAR E DESENHAR OS PRODUTOS
async function carregarCatalogo() {
  let { data: produtos, error } = await banco.from("produtos").select("*");

  if (error) {
    console.error("Erro ao buscar dados:", error);
    return;
  }

  let vitrine = document.getElementById("vitrine");
  vitrine.innerHTML = "";

  produtos.forEach((item) => {
    // A MÁSCARA DE DINHEIRO: Transforma 15.5 em R$ 15,50
    let precoFormatado = Number(item.preco).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

    let div = document.createElement("div");
    div.className = "card-produto";
    div.innerHTML = `
        <img src="${item.imagem_url}" width="150">
        <h3>${item.nome}</h3>
        <p class="categoria-tag">${item.Categoria}</p>
        <p class="preco-destaque">${precoFormatado}</p>
        <button onclick="adicionarAoCarrinho('${item.nome}', ${item.preco})">
        Adicionar ao Carrinho
    </button>
    `;
    vitrine.appendChild(div);
  });
}

carregarCatalogo(); // 1. ADICIONAR ITEM
function adicionarAoCarrinho(nome, preco) {
  const item = { nome, preco };
  carrinho.push(item); // Adiciona na lista
  atualizarCarrinho(); // Atualiza a tela
}

// 2. ATUALIZAR A TELA E O LOCALSTORAGE
function atualizarCarrinho() {
  const listaHtml = document.getElementById("lista-carrinho");
  const totalHtml = document.getElementById("valor-total");

  listaHtml.innerHTML = ""; // Limpa a lista visual
  let somaTotal = 0;

  carrinho.forEach((item, index) => {
    somaTotal += item.preco;
    listaHtml.innerHTML += `<li>${item.nome} - R$ ${item.preco.toFixed(
      2
    )}</li>`;
  });

  // Atualiza o valor total na tela
  totalHtml.innerText = somaTotal.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  // SALVA A LISTA NO NAVEGADOR (LocalStorage)
  localStorage.setItem("meu_carrinho", JSON.stringify(carrinho));
}

// 3. LIMPAR TUDO
function esvaziarCarrinho() {
  carrinho = [];
  atualizarCarrinho();
}

// Inicializa o carrinho ao carregar a página
atualizarCarrinho();
