/* =========================================================
   207 INVERNOS — script.js
   Etapa 1: apenas o essencial pra Abertura.
   Cada etapa nova (Personagens, Atlas, Ordem...) adiciona
   sua própria função de inicialização aqui embaixo,
   chamada a partir de document.addEventListener('DOMContentLoaded', ...).
   ========================================================= */

const prefereMovimentoReduzido = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

document.addEventListener('DOMContentLoaded', () => {
  inicializarPersonagens();
  inicializarAtlas();
  inicializarOrdem();
  inicializarMemorias();
  inicializarSubmundo();
  inicializarEncerramento();
});

/* =========================================================
   PERSONAGENS — grade + modal de ficha
   ========================================================= */
function inicializarPersonagens() {
  const grade = document.getElementById('personagens-grade');
  const overlay = document.getElementById('modal-overlay');
  const ficha = document.getElementById('modal-ficha');
  const conteudo = document.getElementById('modal-conteudo');
  const botaoFechar = document.getElementById('modal-fechar');

  if (!grade || !overlay) return;

  let ultimoFoco = null;

  // monta os 5 fragmentos a partir de CONTEUDO.personagens
  CONTEUDO.personagens.forEach((pessoa) => {
    const card = document.createElement('article');
    card.className = 'ficha-card';
    card.innerHTML = `
      <span class="ficha-card-retrato">
        <img src="${pessoa.imagem}" alt="Retrato de ${pessoa.nome}" loading="lazy"${pessoa.cardObjectPosition ? ` style="object-fit:cover;object-position:${pessoa.cardObjectPosition}"` : ''}>
      </span>
      <span class="ficha-card-legenda">
        <span class="ficha-card-id">${pessoa.identificacao}</span>
        <p class="ficha-card-frase">${pessoa.fraseCurta}</p>
        <button class="ficha-card-botao" type="button" aria-haspopup="dialog">
          <span>Abrir arquivo</span>
        </button>
      </span>
    `;
    card.querySelector('.ficha-card-botao')
      .addEventListener('click', () => abrirFicha(pessoa, card.querySelector('.ficha-card-botao')));
    grade.appendChild(card);
  });

  function abrirFicha(pessoa, origem) {
    ultimoFoco = origem;

    const paragrafos = pessoa.textoArquivo
      .map((par) => `<p class="ficha-paragrafo">${par}</p>`)
      .join('');

    conteudo.innerHTML = `
      <span class="ficha-arquivo-num">Arquivo nº ${pessoa.arquivo} — ${pessoa.identificacao}</span>
      <div class="ficha-retrato">
        <img src="${pessoa.imagem}" alt="Retrato de ${pessoa.nome}">
      </div>
      <h3 class="ficha-nome" id="modal-nome">${pessoa.nome}</h3>
      <div class="ficha-texto">
        ${paragrafos}
      </div>
    `;

    overlay.hidden = false;
    document.body.classList.add('modal-travado');
    // pequeno delay pra garantir que a transição CSS dispare
    requestAnimationFrame(() => overlay.classList.add('aberto'));
    ficha.focus();
  }

  function fecharFicha() {
    overlay.classList.remove('aberto');
    document.body.classList.remove('modal-travado');
    setTimeout(() => { overlay.hidden = true; }, prefereMovimentoReduzido ? 0 : 420);
    if (ultimoFoco) ultimoFoco.focus();
  }

  botaoFechar.addEventListener('click', fecharFicha);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) fecharFicha();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !overlay.hidden) fecharFicha();
  });
}

/* =========================================================
   ATLAS DE LONDRES — marcadores no mapa + blocos de local
   ========================================================= */
function inicializarAtlas() {
  const svgMarcadores = document.getElementById('atlas-marcadores');
  const listaLocais = document.getElementById('atlas-locais');

  if (!svgMarcadores || !listaLocais || !CONTEUDO.locais.atlasLondres) return;

  const NS = 'http://www.w3.org/2000/svg';

  CONTEUDO.locais.atlasLondres.forEach((local) => {
    // bloco de localização abaixo do mapa
    const bloco = document.createElement('article');
    bloco.className = 'atlas-local';
    bloco.id = `atlas-${local.id}`;
    bloco.innerHTML = `
      ${local.imagem ? `
        <span class="atlas-local-retrato">
          <img src="${local.imagem}" alt="${local.nome}" loading="lazy">
        </span>
      ` : ''}
      <span class="ficha-card-id">${local.nome}</span>
      <p class="atlas-local-texto">${local.texto}</p>
    `;
    listaLocais.appendChild(bloco);

    // marcador correspondente no mapa
    const marcador = document.createElementNS(NS, 'g');
    marcador.setAttribute('class', 'atlas-marcador');
    marcador.setAttribute('tabindex', '0');
    marcador.setAttribute('role', 'button');
    marcador.setAttribute('aria-label', `Ver ${local.nome}`);
    marcador.innerHTML = `
      <circle cx="${local.x}" cy="${local.y}" r="14" class="atlas-marcador-halo"></circle>
      <circle cx="${local.x}" cy="${local.y}" r="4.5" class="atlas-marcador-ponto"></circle>
    `;

    const irParaBloco = () => {
      bloco.classList.add('atlas-local-ativo');
      bloco.scrollIntoView({
        behavior: prefereMovimentoReduzido ? 'auto' : 'smooth',
        block: 'center',
      });
      setTimeout(() => bloco.classList.remove('atlas-local-ativo'), 1800);
    };

    marcador.addEventListener('click', irParaBloco);
    marcador.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        irParaBloco();
      }
    });

    svgMarcadores.appendChild(marcador);
  });
}

/* =========================================================
   A ORDEM — monta os 4 documentos a partir de content.js
   ========================================================= */
function inicializarOrdem() {
  const container = document.getElementById('ordem-documentos');
  if (!container || !CONTEUDO.ordem || !CONTEUDO.ordem.documentos) return;

  CONTEUDO.ordem.documentos.forEach((doc) => {
    const bloco = document.createElement('article');
    bloco.className = 'ordem-documento';
    bloco.id = `ordem-${doc.id}`;

    const midia = doc.imagem
      ? `
        <div class="ordem-documento-midia">
          <div class="ordem-documento-retrato${doc.fundoDesfocado ? ' ordem-documento-retrato--preenchida' : ''}">
            ${doc.fundoDesfocado ? `<img class="ordem-documento-retrato-fundo" src="${doc.imagem}" alt="" aria-hidden="true">` : ''}
            <img class="${doc.fundoDesfocado ? 'ordem-documento-retrato-principal' : ''}" src="${doc.imagem}" alt="${doc.titulo}" loading="lazy">
          </div>
          ${doc.legenda ? `<span class="ordem-documento-legenda">${doc.legenda}</span>` : ''}
        </div>
      `
      : '';

    const clausulas = doc.clausulas
      ? `
        <div class="ordem-clausulas">
          ${doc.clausulas
            .map(
              (c) => `
            <div class="ordem-clausula">
              <span class="ordem-clausula-rotulo">${c.rotulo}</span>
              <p class="ordem-clausula-valor">${c.valor}</p>
            </div>
          `
            )
            .join('')}
        </div>
      `
      : '';

    bloco.innerHTML = `
      <span class="ordem-documento-numero">${doc.numero}</span>
      <div class="ordem-documento-corpo">
        ${midia}
        <div class="ordem-documento-texto-col">
          <div class="ordem-documento-cabecalho">
            <h3 class="ordem-documento-titulo">${doc.titulo}</h3>
          </div>
          <p class="ordem-documento-frase">${doc.texto}</p>
          ${clausulas}
        </div>
      </div>
    `;

    container.appendChild(bloco);
  });

  // artefatos avulsos (ex.: mapa da Transilvânia) — sem numeração,
  // sem legenda explicativa além da identificação curta
  if (CONTEUDO.ordem.artefatos) {
    const listaArtefatos = document.createElement('div');
    listaArtefatos.className = 'ordem-artefatos';

    CONTEUDO.ordem.artefatos.forEach((art) => {
      const bloco = document.createElement('article');
      bloco.id = `ordem-${art.id}`;
      bloco.innerHTML = `
        <span class="ordem-artefato-tag">${art.tag}</span>
        <div class="ordem-artefato-moldura">
          <img src="${art.imagem}" alt="${art.legenda}" loading="lazy">
        </div>
        ${art.legenda ? `<span class="ordem-artefato-legenda">${art.legenda}</span>` : ''}
      `;
      listaArtefatos.appendChild(bloco);
    });

    container.appendChild(listaArtefatos);
  }
}

/* =========================================================
   MEMÓRIAS DE EDMUND — carta (texto real, não imagem) +
   itens de "O que ele guardou" com lightbox
   ========================================================= */
function inicializarMemorias() {
  const cartaEl = document.getElementById('memorias-carta');
  const itensEl = document.getElementById('memorias-itens');
  if (!cartaEl || !itensEl || !CONTEUDO.memorias) return;

  const { carta, guardados } = CONTEUDO.memorias;

  // carta — renderizada como HTML real, selecionável
  const paragrafosHtml = carta.paragrafos
    .map((p) => `<p class="memorias-carta-paragrafo">${p}</p>`)
    .join('');
  cartaEl.innerHTML = `
    <p class="memorias-carta-saudacao">${carta.saudacao}</p>
    ${paragrafosHtml}
    <p class="memorias-carta-assinatura">${carta.assinatura}</p>
  `;

  // lightbox — compartilhado pelos 3 itens
  const lightbox = document.getElementById('lightbox-overlay');
  const lightboxImg = document.getElementById('lightbox-imagem');
  const lightboxFechar = document.getElementById('lightbox-fechar');
  let ultimoFocoLightbox = null;

  function abrirLightbox(src, alt, origem) {
    ultimoFocoLightbox = origem;
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightbox.hidden = false;
    document.body.classList.add('modal-travado');
    requestAnimationFrame(() => lightbox.classList.add('aberto'));
  }
  function fecharLightbox() {
    lightbox.classList.remove('aberto');
    document.body.classList.remove('modal-travado');
    setTimeout(() => { lightbox.hidden = true; lightboxImg.src = ''; }, prefereMovimentoReduzido ? 0 : 380);
    if (ultimoFocoLightbox) ultimoFocoLightbox.focus();
  }
  lightboxFechar.addEventListener('click', fecharLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) fecharLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.hidden) fecharLightbox();
  });

  // itens de "O que ele guardou"
  guardados.itens.forEach((item) => {
    const card = document.createElement('button');
    card.className = 'memorias-item';
    card.type = 'button';
    card.setAttribute('aria-haspopup', 'dialog');
    card.innerHTML = `
      <span class="memorias-item-retrato">
        <img src="${item.imagem}" alt="${item.titulo}" loading="lazy">
      </span>
      <span class="memorias-item-legenda">
        <span class="memorias-item-titulo">${item.titulo}</span>
        <span class="memorias-item-frase">${item.frase}</span>
      </span>
    `;
    card.addEventListener('click', () => abrirLightbox(item.imagem, item.titulo, card));
    itensEl.appendChild(card);
  });
}

/* =========================================================
   O SUBMUNDO DE EDMUND — 3 cartões verticais uniformes
   ========================================================= */
function inicializarSubmundo() {
  const container = document.getElementById('submundo-cartoes');
  if (!container || !CONTEUDO.submundo) return;

  CONTEUDO.submundo.cartoes.forEach((c) => {
    const cartao = document.createElement('article');
    cartao.className = 'submundo-cartao';
    cartao.tabIndex = 0;

    const linhasHtml = c.linhas
      .map((l) => `<p class="submundo-cartao-linha">${l}</p>`)
      .join('');

    cartao.innerHTML = `
      <img class="submundo-cartao-img" src="${c.imagem}" alt="${c.titulo}"
           style="object-position:${c.objectPosition || '50% 50%'}" loading="lazy">
      <div class="submundo-cartao-veu"></div>
      <div class="submundo-cartao-texto">
        <span class="submundo-cartao-titulo">${c.titulo}</span>
        ${linhasHtml}
      </div>
    `;

    container.appendChild(cartao);
  });
}

/* =========================================================
   ENCERRAMENTO — chamada final pro Wattpad
   ========================================================= */
function inicializarEncerramento() {
  const container = document.getElementById('encerramento-conteudo');
  if (!container || !CONTEUDO.encerramento) return;

  const e = CONTEUDO.encerramento;
  container.innerHTML = `
    <h2 class="encerramento-titulo">${e.titulo}</h2>
    <p class="encerramento-linha1">"${e.linha1}"</p>
    <p class="encerramento-linha2">${e.linha2}</p>
    <a class="encerramento-botao" href="${e.link}" target="_blank" rel="noopener noreferrer">
      ${e.botaoTexto}
    </a>
    <div class="encerramento-detalhe" aria-hidden="true"></div>
  `;
}
