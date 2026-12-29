// ARQUIVO: api.js (Núcleo de comunicação e sessão do Sistema GAP-BE no GitHub)

const API_URL = "https://script.google.com/macros/s/AKfycbwYVk-Rf9bYHMysrK2oG4dGFo9AWOMnh8f4vMhh_RJ7kZgRlrCCmUf60STcCBDYll3n/exec";

async function chamarBackend(acao, parametros = {}) {
  const resposta = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain' },
    body: JSON.stringify({ action: acao, ...parametros })
  });

  if (!resposta.ok) {
    throw new Error("Falha HTTP na comunicação com o servidor (" + resposta.status + ").");
  }

  const resultado = await resposta.json();
  if (resultado.status === "success") {
    return resultado.data;
  } else {
    throw new Error(resultado.message || "Erro desconhecido no servidor.");
  }
}

// Navegação direta entre arquivos no GitHub Pages
function navegarPara(pagina) {
  const rotas = {
    login: 'index.html',
    home: 'home.html',
    chamada: 'chamada.html',
    situacao: 'situacao.html',
    relatorio: 'relatorio.html',
    dashboard: 'dashboard.html',
    cadastro: 'cadastro.html',
    setor: 'setor.html',
    usuarios: 'usuarios.html',
    auditoria: 'auditoria.html'
  };
  window.location.href = rotas[pagina] || 'index.html';
}

function voltarHome() {
  navegarPara('home');
}

function logout() {
  sessionStorage.clear();
  navegarPara('login');
}

// Proteção de rotas para páginas internas
function exigirSessao() {
  const perfil = sessionStorage.getItem('gap_perfil');
  if (!perfil) {
    logout();
    return false;
  }
  return true;
}
