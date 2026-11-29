/* Roteamento por hash, render das páginas, checklist e barra de HP. */
(function () {
  'use strict';
  var AULAS = window.AULAS || [], REGRAS = window.REGRAS || [];
  var CHAVE = 'ps-onboarding-portal:checklist';
  var main = document.getElementById('conteudo');

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  /* ---------- Armazenamento tolerante a falha ---------- */
  var memoria = {};
  function ler() {
    try { var v = window.localStorage.getItem(CHAVE); if (v) memoria = JSON.parse(v) || {}; } catch (e) { /* sem storage: segue em memória */ }
    return memoria;
  }
  function gravar() { try { window.localStorage.setItem(CHAVE, JSON.stringify(memoria)); } catch (e) { /* ignora */ } }
  ler();

  function progressoAula(a) {
    var m = memoria[a.id] || {}, feitos = 0;
    a.checklist.forEach(function (_, i) { if (m[i]) feitos++; });
    return { feitos: feitos, total: a.checklist.length };
  }
  function atualizarHP() {
    var f = 0, t = 0;
    AULAS.forEach(function (a) { var p = progressoAula(a); f += p.feitos; t += p.total; });
    var pct = t ? Math.round((f / t) * 100) : 0;
    var barra = document.getElementById('hp-barra');
    barra.style.width = pct + '%';
    barra.style.backgroundColor = pct >= 50 ? 'var(--hp)' : pct >= 20 ? 'var(--hp-medio)' : 'var(--hp-baixo)';
    document.getElementById('hp-trilho').setAttribute('aria-valuenow', pct);
    document.getElementById('hp-num').textContent = f + '/' + t + ' · ' + pct + '%';
    AULAS.forEach(function (a) {
      var p = progressoAula(a), el = document.querySelector('.lateral a[data-id="' + a.id + '"]');
      if (el) el.classList.toggle('feita', p.total > 0 && p.feitos === p.total);
    });
  }

  /* ---------- Índice lateral ---------- */
  function montarIndice() {
    var html = '<li><a href="#inicio" data-id="inicio"><span class="nid">··</span><span>Mapa da trilha</span></a></li>', sem = 0;
    AULAS.forEach(function (a) {
      if (a.semana !== sem) { sem = a.semana; html += '<li class="semana-sep" aria-hidden="true">Semana ' + sem + '</li>'; }
      html += '<li><a href="#' + a.id.toLowerCase() + '" data-id="' + a.id + '"><span class="nid">' + a.id + '</span><span>' + esc(a.titulo) + '</span></a></li>';
    });
    document.getElementById('indice').innerHTML = html;
  }

  /* ---------- Página inicial ---------- */
  function paginaInicio() {
    var trilha = '', sem = 0;
    AULAS.forEach(function (a, i) {
      if (a.semana !== sem) {
        if (sem) trilha += '</ol>';
        sem = a.semana;
        trilha += '<h3 class="semana-trilha">Semana ' + sem + '</h3><ol class="trilha">';
      }
      var p = progressoAula(a), est = p.feitos === p.total ? 'feita' : p.feitos ? 'andando' : '';
      trilha += '<li class="etapa ' + est + '"><span class="no" aria-hidden="true">' + String(i).padStart(2, '0') + '</span>' +
        '<a href="#' + a.id.toLowerCase() + '"><span class="t"><code>' + a.id + '</code>' + esc(a.titulo) + '</span>' +
        '<span class="d">' + esc(a.objetivo) + '</span><span class="p">' + p.feitos + '/' + p.total + '</span></a></li>';
    });
    trilha += '</ol>';

    var cmds = [
      ['./curso aula', 'abre este portal na aula atual'],
      ['./curso status', 'mostra em que missão você está e o que falta'],
      ['./curso missao', 'o texto completo da missão'],
      ['./curso dica', 'uma pista, sem entregar a resposta'],
      ['./curso testar', 'roda só os seus testes'],
      ['./curso verificar', 'confere se a missão está cumprida'],
      ['./curso proxima', 'avança quando a verificação passa'],
      ['./curso servidor', 'sobe o simulador local na porta 8000'],
      ['/mentor', 'dentro do claude: chama o modo mentor']
    ].map(function (c) { return '<li><code>' + c[0] + '</code><span>' + c[1] + '</span></li>'; }).join('');

    var regras = REGRAS.map(function (r) { return '<li><b>' + esc(r[0]) + '</b> ' + esc(r[1]) + '</li>'; }).join('');

    return '' +
      '<div class="hero"><div><p class="saudacao">Trilha de onboarding · 4 semanas</p>' +
      '<h1>Bem-vindo ao time, Thales.</h1>' +
      '<p>Este portal fica aberto ao lado do terminal. A missão em si está no <code>./curso missao</code>; aqui você acha o mapa, a cola e o porquê de cada aula. Marque o checklist: a barra de HP lá em cima enche com o seu progresso.</p>' +
      '<p>— Gus</p></div>' +
      '<pre class="caixa-log" aria-label="Exemplo de log de batalha">|turn|1\n|move|p1a: Thales|Ler o código|p2a: Bug\n|-supereffective|p2a: Bug\n|-damage|p2a: Bug|40/100\n|<span class="c">-crit</span>|p2a: Bug\n|<span class="g">-heal</span>|p1a: Thales|100/100|[from] item: Teste verde</pre></div>' +
      '<section class="bloco" aria-labelledby="h-trilha"><h2 id="h-trilha"><span class="num">MAPA</span>A trilha</h2>' + trilha + '</section>' +
      '<section class="bloco" aria-labelledby="h-como"><h2 id="h-como"><span class="num">COMO</span>Como o curso funciona</h2><div class="dupla">' +
      '<div class="cartao"><h3>Terminal</h3><p>Onde você roda o simulador, os testes e o próprio curso.</p></div>' +
      '<div class="cartao"><h3>Claude Code</h3><p>Seu par de programação. Lê o <code>AGENTS.md</code> e as regras do time. Ensina o caminho antes de entregar código.</p></div>' +
      '<div class="cartao"><h3>Portal</h3><p>Esta página. Diagrama, cola e checklist de cada aula. Funciona offline.</p></div>' +
      '</div><div class="cartao" style="margin-top:1rem"><h3>Comandos</h3><ul class="cmds">' + cmds + '</ul></div></section>' +
      '<section class="bloco" aria-labelledby="h-regras"><h2 id="h-regras"><span class="num">13</span>Regras da casa</h2><ol class="regras">' + regras + '</ol></section>' +
      '<p class="aviso"><b>Aviso.</b> Este é um exercício de treinamento, sem vínculo oficial com o Pokémon Showdown nem com qualquer marca citada. O simulador é um projeto open source usado aqui só como base de estudo; o visual deste portal é próprio.</p>';
  }

  /* ---------- Página de aula ---------- */
  function paginaAula(a, idx) {
    var m = memoria[a.id] || {};
    var cola = a.cola.map(function (b, i) {
      return '<div class="trecho"><div class="trecho-cab"><span>' + esc(b.t) + '<small>' + esc(b.l) + '</small></span>' +
        '<button type="button" class="copiar" data-alvo="c-' + i + '" aria-label="Copiar: ' + esc(b.t) + '">Copiar</button></div>' +
        '<pre id="c-' + i + '" tabindex="0"><code>' + esc(b.c) + '</code></pre>' + (b.n ? '<p class="nota">' + esc(b.n) + '</p>' : '') + '</div>';
    }).join('');
    var check = a.checklist.map(function (c, i) {
      return '<li><label><input type="checkbox" data-aula="' + a.id + '" data-i="' + i + '"' + (m[i] ? ' checked' : '') + '><span>' + esc(c) + '</span></label></li>';
    }).join('');
    var arm = a.armadilhas.map(function (x) { return '<li><b>' + esc(x[0]) + '</b>' + esc(x[1]) + '</li>'; }).join('');
    var ant = AULAS[idx - 1], prox = AULAS[idx + 1];
    var p = progressoAula(a);

    return '' +
      '<header class="cab-aula"><div class="meta"><span><b>' + a.id + '</b></span><span>Semana ' + a.semana + ' de 4</span><span>Aula ' + (idx + 1) + ' de ' + AULAS.length + '</span></div>' +
      '<h1>' + esc(a.titulo) + '</h1><p class="objetivo">' + esc(a.objetivo) + '</p>' +
      '<p class="ganho"><small>Habilidade</small><span>' + esc(a.habilidade) + '</span></p></header>' +
      '<section class="bloco" aria-labelledby="h-diag"><h2 id="h-diag"><span class="num">01</span>Mapa visual</h2><figure class="diagrama" style="margin:0">' + a.diagrama() + '<figcaption>' + esc(a.legenda) + '</figcaption></figure></section>' +
      '<section class="bloco" aria-labelledby="h-conc"><h2 id="h-conc"><span class="num">02</span>Conceito em 1 minuto</h2><div class="conceito"><div>' +
      a.conceito.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div><p class="analogia"><strong>Na batalha</strong>' + esc(a.analogia) + '</p></div></section>' +
      '<section class="bloco" aria-labelledby="h-cola"><h2 id="h-cola"><span class="num">03</span>Cola</h2><div class="cola">' + cola + '</div></section>' +
      '<section class="bloco" aria-labelledby="h-check"><h2 id="h-check"><span class="num">04</span>Checklist da aula</h2><ul class="checklist">' + check + '</ul>' +
      '<p class="check-resumo" id="check-resumo" aria-live="polite">' + p.feitos + ' de ' + p.total + ' feitos</p></section>' +
      '<section class="bloco" aria-labelledby="h-arm"><h2 id="h-arm"><span class="num">05</span>Armadilhas comuns</h2><ul class="log">' + arm + '</ul></section>' +
      '<section class="bloco" aria-labelledby="h-gus"><h2 id="h-gus"><span class="num">06</span>Do dia a dia do Gus</h2><div class="gus"><span class="avatar" aria-hidden="true">G</span><blockquote><p style="margin:0">' + esc(a.gus) + '</p><cite>Gus, dev sênior e seu mentor</cite></blockquote></div></section>' +
      '<nav class="navaulas" aria-label="Navegação entre aulas">' +
      (ant ? '<a class="ant" href="#' + ant.id.toLowerCase() + '"><small>← ' + ant.id + '</small>' + esc(ant.titulo) + '</a>' : '<span></span>') +
      '<a class="mapa" href="#inicio">Mapa da trilha</a>' +
      (prox ? '<a class="prox" href="#' + prox.id.toLowerCase() + '"><small>' + prox.id + ' →</small>' + esc(prox.titulo) + '</a>' : '<span></span>') +
      '</nav>';
  }

  /* ---------- Rota ---------- */
  function rota() {
    var h = (location.hash || '').replace(/^#/, '').toLowerCase();
    var idx = -1;
    AULAS.forEach(function (a, i) { if (a.id.toLowerCase() === h) idx = i; });
    var atual = idx >= 0 ? AULAS[idx].id : 'inicio';
    main.innerHTML = idx >= 0 ? paginaAula(AULAS[idx], idx) : paginaInicio();
    document.title = (idx >= 0 ? AULAS[idx].id + ' · ' + AULAS[idx].titulo : 'Mapa da trilha') + ' · Portal do onboarding';
    document.querySelectorAll('.lateral a').forEach(function (el) {
      if (el.getAttribute('data-id') === atual) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
    });
    document.body.classList.remove('menu-aberto');
    document.getElementById('btn-menu').setAttribute('aria-expanded', 'false');
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
    atualizarHP();
  }

  /* ---------- Copiar ---------- */
  function selecionar(el) {
    try { var r = document.createRange(); r.selectNodeContents(el); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); } catch (e) { /* ignora */ }
  }
  function marcar(btn, txt, ok) {
    btn.textContent = txt; btn.classList.toggle('ok', ok);
    setTimeout(function () { btn.textContent = 'Copiar'; btn.classList.remove('ok'); }, 1800);
  }
  function copiar(btn) {
    var pre = document.getElementById(btn.getAttribute('data-alvo'));
    if (!pre) return;
    var texto = pre.textContent;
    function fallback() {
      selecionar(pre);
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      marcar(btn, ok ? 'Copiado' : 'Selecionado: Ctrl+C', ok);
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(texto).then(function () { marcar(btn, 'Copiado', true); }, fallback);
      } else { fallback(); }
    } catch (e) { fallback(); }
  }

  /* ---------- Eventos ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.copiar');
    if (b) copiar(b);
  });
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (!t.matches || !t.matches('.checklist input')) return;
    var id = t.getAttribute('data-aula'), i = t.getAttribute('data-i');
    memoria[id] = memoria[id] || {};
    if (t.checked) memoria[id][i] = 1; else delete memoria[id][i];
    gravar();
    var a = AULAS.filter(function (x) { return x.id === id; })[0], p = progressoAula(a);
    var r = document.getElementById('check-resumo');
    if (r) r.textContent = p.feitos + ' de ' + p.total + ' feitos' + (p.feitos === p.total ? ' · aula fechada, HP cheio nessa' : '');
    atualizarHP();
  });
  document.getElementById('btn-menu').addEventListener('click', function () {
    var aberto = document.body.classList.toggle('menu-aberto');
    this.setAttribute('aria-expanded', aberto ? 'true' : 'false');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('menu-aberto')) {
      document.body.classList.remove('menu-aberto');
      document.getElementById('btn-menu').setAttribute('aria-expanded', 'false');
      document.getElementById('btn-menu').focus();
    }
  });
  window.addEventListener('hashchange', rota);

  montarIndice();
  rota();
})();
