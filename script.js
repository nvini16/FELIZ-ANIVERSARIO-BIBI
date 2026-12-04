// ====== CONFIGURAÇÃO - É AQUI QUE TU VAI TROCAR ======
const TEMPO_FOTO = 3500;   // tempo que cada foto fica no centro (ms)
const TEMPO_TITULO = 3000; // tempo do título (ms)
const TEMPO_TEXTO = 8000;  // tempo do texto final (ms)
const TEMPO_SAIDA = 1300;  // tempo da saída devagar subindo (deve bater com o CSS)

const PASTA_FOTOS = "assets";
const TOTAL_FOTOS = 23;
const MUSICA_SRC = "assets/musica.mp3"; // coloque seu arquivo de áudio aqui
const NOME_FAIXA = "Para Bibi";

// Gera automaticamente: assets/foto1.jpg ... assets/foto23.jpg
const fotos = Array.from(
  { length: TOTAL_FOTOS },
  (_, i) => `${PASTA_FOTOS}/foto${i + 1}.jpg`
);
// =====================================================

const btn = document.getElementById('btn-surpresa');
const btnMusica = document.getElementById('btn-musica');
const musicaEl = document.getElementById('musica-fundo');
const telaInicial = document.getElementById('tela-inicial');
const palco = document.getElementById('palco');
const cenaFinal = document.getElementById('cena-final');
const progressoContainer = document.getElementById('progresso-container');
const playerVertical = document.getElementById('player-vertical');
const btnPlayerToggle = document.getElementById('btn-player-toggle');
const equalizerEl = playerVertical.querySelector('.equalizer');
const labelPlayer = document.getElementById('label-player');

musicaEl.src = MUSICA_SRC;
musicaEl.addEventListener('error', () => {
  console.error('Erro ao carregar o áudio:', musicaEl.src, musicaEl.error);
  labelPlayer.textContent = 'Sem áudio';
  sincronizarEstadoMusica(false);
});
labelPlayer.textContent = NOME_FAIXA;

let musicaHabilitada = true;

function sincronizarEstadoMusica(tocando) {
  const textoBotao = btnMusica.querySelector('.texto-musica');
  const iconeBotao = btnMusica.querySelector('.icone-musica');

  if (musicaHabilitada) {
    btnMusica.classList.remove('mutada');
    btnMusica.setAttribute('aria-pressed', 'false');
    if (textoBotao) textoBotao.textContent = 'Música: Ligada';
    if (iconeBotao) iconeBotao.textContent = '🎵';
  } else {
    btnMusica.classList.add('mutada');
    btnMusica.setAttribute('aria-pressed', 'true');
    if (textoBotao) textoBotao.textContent = 'Música: Desligada';
    if (iconeBotao) iconeBotao.textContent = '🔇';
  }

  if (tocando) {
    equalizerEl.classList.add('tocando');
    btnPlayerToggle.textContent = '⏸';
    btnPlayerToggle.title = 'Pausar música';
  } else {
    equalizerEl.classList.remove('tocando');
    btnPlayerToggle.textContent = '▶';
    btnPlayerToggle.title = 'Tocar música';
  }
}

btnMusica.addEventListener('click', () => {
  musicaHabilitada = !musicaHabilitada;
  if (!musicaHabilitada) {
    musicaEl.pause();
    sincronizarEstadoMusica(false);
  } else {
    sincronizarEstadoMusica(!musicaEl.paused);
  }
});

btnPlayerToggle.addEventListener('click', async () => {
  if (musicaEl.paused) {
    musicaHabilitada = true;
    try {
      await musicaEl.play();
      sincronizarEstadoMusica(true);
    } catch (e) {
      sincronizarEstadoMusica(false);
    }
  } else {
    musicaEl.pause();
    sincronizarEstadoMusica(false);
  }
});

// Cria os indicadores de progresso na direita
const itensProgresso = fotos.map(() => {
  const item = document.createElement('div');
  item.className = 'prog-item';
  const fill = document.createElement('div');
  fill.className = 'prog-fill';
  item.appendChild(fill);
  progressoContainer.appendChild(item);
  return { item, fill };
});

// Cria as cenas das fotos automaticamente
fotos.forEach((src) => {
  const div = document.createElement('div');
  div.className = 'cena';
  const img = document.createElement('img');
  img.src = src;
  img.className = 'foto';
  div.appendChild(img);
  palco.insertBefore(div, cenaFinal);
});

const todasCenas = document.querySelectorAll('.cena');

function atualizarProgresso(indiceCena) {
  const indiceFoto = indiceCena - 1; // índice 0 é o título

  if (indiceFoto < 0 || indiceFoto >= fotos.length) {
    progressoContainer.classList.remove('visivel');
    playerVertical.classList.remove('visivel');
    return;
  }

  progressoContainer.classList.add('visivel');
  playerVertical.classList.add('visivel');

  itensProgresso.forEach(({ item, fill }, idx) => {
    fill.style.transition = 'none';
    if (idx < indiceFoto) {
      item.classList.add('concluido');
      fill.style.height = '100%';
    } else if (idx === indiceFoto) {
      item.classList.remove('concluido');
      fill.style.height = '0%';
      void fill.offsetHeight;
      fill.style.transition = `height ${TEMPO_FOTO}ms linear`;
      fill.style.height = '100%';
    } else {
      item.classList.remove('concluido');
      fill.style.height = '0%';
    }
  });
}

function mostrarCena(i) {
  // Se acabou, volta pra PRIMEIRA FOTO (índice 1), não pro título
  if (i >= todasCenas.length) {
    prepararLoopFotos();
    mostrarCena(1);
    return;
  }

  const cena = todasCenas[i];
  cena.style.display = 'flex';
  void cena.offsetHeight;
  cena.classList.add('ativa');

  atualizarProgresso(i);

  let tempo = TEMPO_TITULO;
  if (i > 0 && i < todasCenas.length - 1) tempo = TEMPO_FOTO;
  if (i === todasCenas.length - 1) {
    tempo = TEMPO_TEXTO;
    soltarConfetes();
  }

  setTimeout(() => {
    cena.classList.remove('ativa');
    cena.classList.add('saindo');
    setTimeout(() => {
      cena.style.display = 'none';
      mostrarCena(i + 1);
    }, TEMPO_SAIDA);
  }, tempo);
}

// Reseta só fotos + texto final + barra de progresso, deixa o título fora do loop
function prepararLoopFotos() {
  todasCenas.forEach((c, index) => {
    if (index === 0) return;
    c.classList.remove('ativa', 'saindo');
    c.style.display = 'none';
  });
  itensProgresso.forEach(({ item, fill }) => {
    item.classList.remove('concluido');
    fill.style.transition = 'none';
    fill.style.height = '0%';
  });
}

function soltarConfetes() {
  const cores = ['#ff5a8a', '#ffd166', '#06d6a0', '#118ab2', '#ff9f1c'];
  for (let i = 0; i < 120; i++) {
    const c = document.createElement('div');
    c.className = 'confete';
    c.style.left = Math.random() * 100 + 'vw';
    c.style.background = cores[Math.floor(Math.random() * cores.length)];
    c.style.animationDuration = (Math.random() * 2 + 2) + 's';
    c.style.animationDelay = (Math.random() * 0.5) + 's';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 5000);
  }
}

const CORES_CORACAO = ['💗', '💖', '💕', '💘', '❤️'];

function soltarCoracoesinhos(origemEl) {
  return new Promise((resolve) => {
    const rect = origemEl.getBoundingClientRect();
    const centroX = rect.left + rect.width / 2;
    const centroY = rect.top + rect.height / 2;

    const total = 26;
    let maiorTempoTotal = 0;

    for (let i = 0; i < total; i++) {
      const el = document.createElement('span');
      el.className = 'coracaozinho';
      el.textContent = CORES_CORACAO[Math.floor(Math.random() * CORES_CORACAO.length)];

      const spawnX = centroX + (Math.random() - 0.5) * rect.width * 0.9;
      const spawnY = centroY + (Math.random() - 0.5) * 20;
      const dx = (Math.random() - 0.5) * 220;
      const dy = -(110 + Math.random() * 190);
      const rot = (Math.random() - 0.5) * 50;
      const duracaoMs = Math.round(1100 + Math.random() * 600);
      const delayMs = Math.round(Math.random() * 350);

      el.style.left = `${spawnX}px`;
      el.style.top = `${spawnY}px`;
      el.style.fontSize = `${18 + Math.round(Math.random() * 14)}px`;
      el.style.setProperty('--dx', `${dx}px`);
      el.style.setProperty('--dy', `${dy}px`);
      el.style.setProperty('--rot', `${rot}deg`);
      el.style.setProperty('--duracao', `${duracaoMs}ms`);
      el.style.animationDelay = `${delayMs}ms`;

      document.body.appendChild(el);

      const fimDeste = delayMs + duracaoMs;
      if (fimDeste > maiorTempoTotal) maiorTempoTotal = fimDeste;

      setTimeout(() => el.remove(), fimDeste + 60);
    }

    setTimeout(resolve, maiorTempoTotal);
  });
}

btn.addEventListener('click', async () => {
  if (btn.disabled) return;
  btn.disabled = true;
  btnMusica.disabled = true;

  if (musicaHabilitada) {
    try {
      await musicaEl.play();
      sincronizarEstadoMusica(true);
    } catch (e) {
      sincronizarEstadoMusica(false);
    }
  }

  await soltarCoracoesinhos(btn);

  telaInicial.style.display = 'none';
  palco.style.display = 'block';
  mostrarCena(0);
});