const valorEl = document.getElementById('valor');
const detalhesEl = document.getElementById('detalhes');

async function buscarCotacao() {
  valorEl.textContent = 'Carregando...';
  try {
    const resposta = await fetch('https://economia.awesomeapi.com.br/json/last/USD-BRL');
    const dados = await resposta.json();
    const usd = dados.USDBRL;
    const compra = Number(usd.bid).toLocaleString('pt-BR', { style:'currency', currency:'BRL' });
    valorEl.textContent = compra;
    detalhesEl.textContent = `Máxima do dia: R$ ${Number(usd.high).toFixed(2)} · Mínima: R$ ${Number(usd.low).toFixed(2)}`;
  } catch (erro) {
    valorEl.textContent = 'Erro ao buscar';
    detalhesEl.textContent = 'Verifique sua conexão e tente de novo.';
  }
}

document.getElementById('atualizar').addEventListener('click', buscarCotacao);
buscarCotacao();
