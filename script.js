 // ====== CONFIGURAÇÃO - É AQUI QUE TU VAI TROCAR ======
  const TEMPO_FOTO = 3000; // 3 segundos cada foto
  const TEMPO_TITULO = 3000; // 3 segundos o título
  const TEMPO_TEXTO = 8000; // tempo do texto final

  // TROQUE PELOS NOMES DAS TUAS FOTOS
  // Deixa as fotos na mesma pasta que esse arquivo
  const fotos = [
  "foto1.jpg",
  "foto2.jpg",
  "foto3.jpg",
  "foto4.jpg",
  "foto5.jpg",
  "foto6.jpg",
  "foto7.jpg",
  "foto8.jpg",
  "foto9.jpg",
  "foto10.jpg",
  "foto11.jpg",
  "foto12.jpg",
  "foto13.jpg",
  "foto14.jpg",
  "foto15.jpg",
  "foto16.jpg",
  "foto17.jpg",
  "foto18.jpg",
  "foto19.jpg",
  "foto20.jpg",
  "foto21.jpg",
  "foto22.jpg",
  "foto23.jpg",
  "foto24.jpg",
  "foto25.jpg",
  "foto26.jpg",
  "foto27.jpg",
  "foto28.jpg",
  "foto29.jpg",
  "foto30.jpg"
];
  // =====================================================

  const btn = document.getElementById('btn-surpresa');
  const telaInicial = document.getElementById('tela-inicial');
  const palco = document.getElementById('palco');
  const cenaTitulo = document.getElementById('cena-titulo');
  const cenaFinal = document.getElementById('cena-final');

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

  function mostrarCena(i) {
    // Se acabou, volta pra PRIMEIRA FOTO (índice 1), não pro título
    if (i >= todasCenas.length) {
      prepararLoopFotos();
      mostrarCena(1);
      return;
    }
    const cena = todasCenas[i];
    cena.classList.add('ativa');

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
      }, 800); // tempo da animação de subir
    }, tempo);
  }

  // NOVO: reseta só fotos + texto final, deixa o título fora do loop
  function prepararLoopFotos() {
    todasCenas.forEach((c, index) => {
      if (index === 0) return; // pula o título, ele não volta mais
      c.classList.remove('ativa', 'saindo');
      c.style.display = '';
    });
  }

  function soltarConfetes() {
    const cores = ['#ff5a8a','#ffd166','#06d6a0','#118ab2','#ff9f1c'];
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

  btn.addEventListener('click', () => {
    telaInicial.style.display = 'none';
    palco.style.display = 'block';
    mostrarCena(0);
  });