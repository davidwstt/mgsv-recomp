// mgsv-nx (2026-12-15): English / Português (Brasil) for the page's own texts. Each element marked data-i18n keeps its
// English HTML; PT below replaces it. The choice is kept in this browser (localStorage); the first visit follows the
// browser's language. The installer's messages while it works stay in English.
const PT = {
  h1: 'instalador web',
  chip_menu: 'Menu Gráficos',
  chip_local: '100% no seu navegador',
  lead: 'Monta o pacote do <strong>Nintendo Switch</strong> de <strong data-game="title"></strong> a partir da sua própria ' +
    'cópia. Tudo roda <strong>neste navegador</strong>: nada é enviado.',
  by: 'Por <a href="https://www.youtube.com/@Davidwstt" target="_blank" rel="noopener" style="color:#ff4d4d;font-weight:700;' +
    'text-decoration:none">▶ Davidwstt</a> no YouTube — se inscreva e ative o 🔔',
  already_h: 'Já instalou uma versão antiga? É só atualizar',
  already_p: 'Se você já criou um pacote com este instalador, <strong>não</strong> precisa dos discos de novo. Baixe só os ' +
    'arquivos novos (programa, shaders e configuração, uns 230 MB):',
  already_btn: 'Baixar a atualização (mgsv-nx-update.zip)',
  already_ol: '<li>Extraia o zip na <strong>raiz do cartão SD</strong> e aceite <strong>substituir</strong> os arquivos.</li>' +
    '<li><strong>Mantenha</strong> a pasta <code>switch/mgsv-nx/game_root</code>: os arquivos do jogo não mudam.</li>' +
    '<li>As configurações gráficas voltam ao padrão (Equilibrado): ajuste de novo no menu Gráficos do jogo.</li>',
  already_first: 'Primeira vez? Pule este quadro e siga os passos abaixo.',
  s1_h: 'Escolha o seu jogo',
  s1_pick: '<strong>Escolha só UMA das duas opções abaixo</strong> — são dois jeitos de dar o mesmo jogo, não dois passos.',
  s1_both: '① Escolher as duas imagens de disco (DVD1 + DVD2) — mais fácil',
  s1_one: '② Só uma imagem de disco (DVD2)',
  s1_note: '<strong>Recomendado: opção ①</strong> — selecione os <strong>dois</strong> arquivos <code>.iso</code> do seu MGSV de ' +
    'Xbox 360 de uma vez; o instalador acha o jogo no DVD2 e os dados de instalação no DVD1 sozinho, então você não precisa saber qual ' +
    'disco é qual. A opção ② é só para o <code>.iso</code> do DVD2.',
  s2_h: 'Adicione o DVD1 (obrigatório)',
  s2_pk: 'Escolher pacotes',
  s2_fd: 'Escolher uma pasta de pacotes',
  s2_note: '<strong>Obrigatório:</strong> sem estes pacotes o jogo pede o "disco 1". Preenchido <strong>automaticamente</strong> se você escolheu as duas imagens de disco no passo 1. Ou adicione à mão ' +
    'os 4 pacotes de instalação do DVD1 (<code>content/0000000000000000/4B4E085E/00000002/</code>).<br><strong>São os 4 pacotes do DVD1 do ' +
    'próprio Phantom Pain, não uma DLC.</strong> Não coloque o Metal Gear Solid V: Ground Zeroes nem outro jogo aqui: ele tem instalador próprio.',
  s3_h: 'Crie o pacote',
  s3_note: 'O programa do Switch e os shaders do jogo são baixados e juntados no zip com os arquivos do seu jogo — tudo fica ' +
    'neste navegador, nada é enviado. O zip vai sendo baixado enquanto é montado.<br><strong>Antes de começar:</strong> uns 15 GB livres ' +
    'no disco onde vai salvar; use o Chrome ou o Edge num computador (não no celular, nem em janela anônima); deixe esta aba aberta ' +
    'e na frente, e o computador na tomada, até aparecer "Finished" (10 a 40 minutos).',
  s4_h: 'Copie para o Switch',
  s4_ol: '<li>Se você tem uma versão antiga e vai fazer o pacote completo, apague antes a pasta ' +
    '<code>switch/<span data-game="package"></span>/game_root</code>: um arquivo desempacotado que sobrar lá é usado no lugar ' +
    'do empacotado.</li>' +
    '<li>Extraia o zip na raiz do cartão SD: ele cria <code>switch/<span data-game="package"></span>/</code>.</li>' +
    '<li>No <strong>Sphaira</strong>, ache o jogo, aperte X para abrir as Opções e escolha <strong>Install Forwarder</strong>. ' +
    'Confira se o <strong>Address Space</strong> está em <strong>39-bit</strong>, escolha <strong>Create Forwarder</strong> e ' +
    'abra o jogo pela tela inicial.</li>' +
    '<li>Abra com a <strong>RAM cheia</strong>: use o Title Takeover (segure <strong>R</strong> ao abrir qualquer jogo e inicie ' +
    'o MGSV pelo menu Homebrew) ou um forwarder — o modo applet não tem memória suficiente.</li>',
  help_h: '❓ Problemas? / Erros comuns',
  help_p: '<strong>Versão que funciona:</strong> a cópia <strong>Region Free (RF)</strong> — o <code>Default.xex</code> precisa ' +
    'ter o SHA-256 <code>8cc81ac9…0b41ee</code> (36.884.480 bytes). Se o seu for diferente, é outra versão/dump e ainda não ' +
    'funciona aqui.',
  help_ul: '<li><strong>"different version / not supported":</strong> seu dump é de outra versão/região. Copie o SHA-256 ' +
    'mostrado e mande pra gente.</li>' +
    '<li><strong>Falta arquivo / cópia incompleta:</strong> use o <code>.iso</code> <strong>completo</strong> do DVD2 (com o ' +
    '<code>Default.xex</code> <em>e</em> a pasta <code>master/</code>), não só o Default.xex.</li>' +
    '<li><strong>Qualquer outro erro:</strong> clique em <strong>Copiar log</strong> e cole numa issue do GitHub.</li>',
  help_copy: '📋 Copiar log para relatar',
  help_issue: 'Abrir uma issue no GitHub',
  foot1: 'Por <a href="https://www.youtube.com/@Davidwstt" target="_blank" rel="noopener" style="color:#ff4d4d;' +
    'text-decoration:none"><strong>Davidwstt</strong></a> no YouTube · projeto de fã, sem fins lucrativos, não afiliado à Konami.',
};

const EN = {};
const marked = [...document.querySelectorAll('[data-i18n]')];
for (const el of marked) EN[el.dataset.i18n] = el.innerHTML;
const game = fetch('./game.json', { cache: 'no-cache' }).then((r) => r.json()).catch(() => ({}));

async function setLang(lang) {
  const table = lang === 'pt' ? PT : EN;
  for (const el of marked) {
    const html = table[el.dataset.i18n];
    if (html !== undefined) el.innerHTML = html;
  }
  // the game's names inside the swapped texts, as app.js fills them
  const g = await game;
  for (const el of document.querySelectorAll('[data-game]')) if (g[el.dataset.game]) el.textContent = g[el.dataset.game];
  // the texts app.js writes, only while they are still the first ones (a choice made stays as app.js wrote it)
  const pairs = [['Nothing chosen yet.', 'Nada escolhido ainda.'], ['None.', 'Nenhum.']];
  for (const id of ['chosen', 'dlc-chosen', 'update-chosen']) {
    const el = document.getElementById(id);
    for (const [en, pt] of pairs) {
      if (el && (el.textContent === en || el.textContent === pt)) el.textContent = lang === 'pt' ? pt : en;
    }
  }
  const create = document.getElementById('create');
  if (create && g.package) {
    const now = create.textContent;
    if (now === `Create ${g.package}.zip` || now === `Criar ${g.package}.zip` || now === 'Create the zip') {
      create.textContent = lang === 'pt' ? `Criar ${g.package}.zip` : `Create ${g.package}.zip`;
    }
  }
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  for (const b of document.querySelectorAll('.lang button')) b.classList.toggle('on', b.dataset.lang === lang);
  try { localStorage.setItem('mgsv-lang', lang); } catch {}
}

for (const b of document.querySelectorAll('.lang button')) b.addEventListener('click', () => setLang(b.dataset.lang));
// app.js labels the Create button once game.json is in: in Portuguese, follow it
const createButton = document.getElementById('create');
if (createButton) {
  new MutationObserver(() => {
    const m = /^Create (.+\.zip)$/.exec(createButton.textContent);
    if (m && document.documentElement.lang === 'pt-BR') createButton.textContent = `Criar ${m[1]}`;
  }).observe(createButton, { childList: true, characterData: true, subtree: true });
}
let saved = null;
try { saved = localStorage.getItem('mgsv-lang'); } catch {}
setLang(saved || ((navigator.language || '').toLowerCase().startsWith('pt') ? 'pt' : 'en'));
