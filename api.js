// ARQUIVO: api.js (Núcleo de comunicação, Token de Sessão e navegação GAP-BE)

const API_URL = "https://script.google.com/macros/s/AKfycbwYVk-Rf9bYHMysrK2oG4dGFo9AWOMnh8f4vMhh_RJ7kZgRlrCCmUf60STcCBDYll3n/exec";

async function chamarBackend(acao, parametros = {}) {
  const sessionToken = sessionStorage.getItem('gap_token') || "";

  const resposta = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain' },
    body: JSON.stringify({ action: acao, sessionToken: sessionToken, ...parametros })
  });

  if (!resposta.ok) {
    throw new Error("Falha HTTP na comunicação com o servidor (" + resposta.status + ").");
  }

  const resultado = await resposta.json();
  if (resultado.status === "success") {
    return resultado.data;
  } else {
    const msg = resultado.message || "Erro desconhecido no servidor.";
    if (msg.startsWith("SESSAO_EXPIRADA:")) {
      sessionStorage.clear();
      alert(msg.replace("SESSAO_EXPIRADA:", "").trim());
      navegarPara('login');
      throw new Error(msg);
    }
    throw new Error(msg);
  }
}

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
  const token = sessionStorage.getItem('gap_token');
  if (token) {
    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ action: 'encerrarSessao', sessionToken: token }),
      keepalive: true
    }).catch(() => {});
  }
  sessionStorage.clear();
  navegarPara('login');
}

function exigirSessao() {
  const perfil = sessionStorage.getItem('gap_perfil');
  const token = sessionStorage.getItem('gap_token');
  if (!perfil || !token) {
    sessionStorage.clear();
    navegarPara('login');
    return false;
  }
  return true;
}
