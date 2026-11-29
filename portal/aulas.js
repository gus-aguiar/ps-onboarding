/* Conteúdo das aulas. Script clássico: define window.AULAS e window.REGRAS. */
(function () {
  'use strict';

  /* ---------- Mini-kit de desenho (coordenadas escolhidas à mão em cada aula) ---------- */
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  var uid = '';
  function svg(id, w, h, titulo, corpo) {
    uid = id;
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-labelledby="t-' + id + '" xmlns="http://www.w3.org/2000/svg">' +
      '<title id="t-' + id + '">' + esc(titulo) + '</title>' +
      '<defs>' +
      '<marker id="p-' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="ponta" d="M0,0 L10,5 L0,10 z"/></marker>' +
      '<marker id="pt-' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="ponta-t" d="M0,0 L10,5 L0,10 z"/></marker>' +
      '</defs>' + corpo + '</svg>';
  }
  /* caixa com várias linhas; a primeira em negrito */
  function cx(x, y, w, h, linhas, tipo) {
    linhas = [].concat(linhas);
    var s = '<rect class="' + (tipo || 'cx') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8"/>';
    var lh = 18, y0 = y + h / 2 - ((linhas.length - 1) * lh) / 2 + 5;
    linhas.forEach(function (l, i) {
      var cls = i === 0 ? 'tx-f' : (l.charAt(0) === '~' ? 'tx-m' : 'tx-p');
      s += '<text class="' + cls + '" x="' + (x + w / 2) + '" y="' + (y0 + i * lh) + '" text-anchor="middle">' + esc(l.replace(/^~/, '')) + '</text>';
    });
    return s;
  }
  function txt(x, y, t, cls, anchor) {
    return '<text class="' + (cls || 'tx') + '" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'start') + '">' + esc(t) + '</text>';
  }
  /* seta reta; dupla = ponta nas duas extremidades; tracejada = retorno/opcional */
  function seta(x1, y1, x2, y2, rot, op) {
    op = op || {};
    var t = op.tracejada, m = 'url(#' + (t ? 'pt-' : 'p-') + uid + ')';
    var s = '<line class="' + (t ? 'seta-t' : 'seta') + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" marker-end="' + m + '"' + (op.dupla ? ' marker-start="' + m + '"' : '') + '/>';
    if (rot) s += txt(op.rx != null ? op.rx : (x1 + x2) / 2, op.ry != null ? op.ry : (y1 + y2) / 2 - 7, rot, 'tx-a', op.ra || 'middle');
    return s;
  }
  function caminho(d, rot, rx, ry, op) {
    op = op || {};
    var t = op.tracejada, m = 'url(#' + (t ? 'pt-' : 'p-') + uid + ')';
    return '<path class="' + (t ? 'seta-t' : 'seta') + '" d="' + d + '" marker-end="' + m + '"/>' + (rot ? txt(rx, ry, rot, 'tx-a', op.ra || 'middle') : '');
  }
  function xis(cxp, cyp, r) {
    return '<line class="seta-r" x1="' + (cxp - r) + '" y1="' + (cyp - r) + '" x2="' + (cxp + r) + '" y2="' + (cyp + r) + '"/>' +
      '<line class="seta-r" x1="' + (cxp + r) + '" y1="' + (cyp - r) + '" x2="' + (cxp - r) + '" y2="' + (cyp + r) + '"/>';
  }

  /* ---------- Diagramas ---------- */
  var D = {};

  D.m00 = function () { uid = 'm00';
    var c = '';
    c += cx(20, 150, 100, 60, ['Você', 'Thales']);
    c += cx(170, 150, 120, 60, ['Terminal', '~./curso']);
    c += cx(340, 150, 130, 60, ['Claude Code', 'o agente'], 'cx-a');
    c += '<rect class="cx-m" x="520" y="30" width="180" height="300" rx="12"/>';
    c += txt(610, 54, 'harness', 'tx-a', 'middle');
    ['AGENTS.md', 'skills', 'subagents', 'hooks', 'MCP'].forEach(function (n, i) { c += cx(540, 68 + i * 50, 140, 38, ['~' + n].map(function (s) { return s; }).concat([]), 'cx-b'); });
    c += cx(760, 70, 150, 64, ['Simulador', '~upstream/'], 'cx');
    c += cx(760, 230, 150, 64, ['Nosso código', '~overlay/'], 'cx-v');
    c += seta(122, 180, 168, 180, '', { dupla: true });
    c += seta(292, 180, 338, 180, '', { dupla: true });
    c += seta(472, 180, 518, 180, 'lê', { dupla: true });
    c += seta(702, 110, 758, 102, 'edita', { dupla: true });
    c += seta(835, 228, 835, 136, 'symlink', { tracejada: true, rx: 845, ry: 186, ra: 'start' });
    c += txt(20, 300, 'O agente nunca edita upstream/: o que é nosso mora em overlay/', 'tx-p');
    return svg('m00', 930, 345, 'Você, terminal, Claude Code, harness e simulador', c);
  };

  D.m01 = function () { uid = 'm01';
    var c = '';
    c += cx(20, 40, 160, 64, ['Escolha', '~move 1']);
    c += cx(230, 40, 170, 64, ['~sim/battle.ts', 'roda o turno']);
    c += cx(450, 30, 220, 84, ['~sim/battle-actions.ts', '~useMove()', '~getDamage()'], 'cx-a');
    c += cx(450, 200, 220, 64, ['Eventos', 'item, habilidade, clima'], 'cx-b');
    c += cx(230, 200, 170, 64, ['Protocolo', '~|move|  |-damage|']);
    c += cx(20, 200, 160, 64, ['Cliente', 'mostra na tela']);
    c += seta(182, 72, 228, 72);
    c += seta(402, 72, 448, 72);
    c += seta(560, 116, 560, 198, 'runEvent', { rx: 570, ry: 162, ra: 'start' });
    c += seta(448, 232, 402, 232);
    c += seta(228, 232, 182, 232);
    c += txt(20, 300, 'Siga o golpe com rg e anote cada parada como arquivo:linha.', 'tx-p');
    return svg('m01', 700, 315, 'Caminho de um golpe pelo simulador', c);
  };

  D.m02 = function () { uid = 'm02';
    var c = '', aneis = [
      ['MCP', 'com o quê (ferramentas externas)', 'cx-m'],
      ['subagents', 'quem faz', 'cx-m'],
      ['skills', 'como fazer', 'cx-m'],
      ['hooks', 'impedir (roda sempre)', 'cx-r'],
      ['settings · permissions', 'permitir / negar', 'cx-b'],
      ['AGENTS.md', 'pedir', 'cx-a']
    ];
    aneis.forEach(function (a, i) {
      var x = 10 + i * 55, y = 10 + i * 30, w = 800 - i * 110, h = 420 - i * 60;
      c += '<rect class="' + a[2] + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14"/>';
      c += txt(x + 14, y + 20, a[0], 'tx-f') + txt(x + 14 + a[0].length * 8.6 + 10, y + 20, a[1], 'tx-p');
    });
    c += cx(340, 190, 140, 60, ['Modelo', 'o cérebro'], 'cx');
    return svg('m02', 820, 440, 'Anatomia do harness em camadas', c);
  };

  D.m03 = function () { uid = 'm03';
    var c = '', xs = [20, 225, 430, 635];
    c += cx(xs[0], 40, 160, 60, ['Relato', '~PSO-101']);
    c += cx(xs[1], 40, 160, 60, ['Triagem', 'é bug ou decisão?']);
    c += cx(xs[2], 40, 160, 60, ['Reprodução', 'seed fixa'], 'cx-b');
    c += cx(xs[3], 40, 160, 60, ['Teste vermelho', 'falha pelo motivo certo'], 'cx-r');
    c += cx(xs[3], 190, 160, 60, ['Correção mínima', 'só o necessário'], 'cx-a');
    c += cx(xs[2], 190, 160, 60, ['Teste verde', 'mesmo teste passa'], 'cx-v');
    c += cx(xs[1], 190, 160, 60, ['PR com evidência', 'vermelho + verde']);
    c += cx(xs[0], 190, 160, 60, ['Merge', 'é humano'], 'cx-m');
    for (var i = 0; i < 3; i++) c += seta(xs[i] + 162, 70, xs[i + 1] - 2, 70);
    c += seta(715, 102, 715, 188);
    for (var j = 3; j > 0; j--) c += seta(xs[j] - 2, 220, xs[j - 1] + 162, 220);
    c += txt(20, 290, 'Pular o vermelho = não saber se o teste testa alguma coisa.', 'tx-p');
    return svg('m03', 815, 305, 'Ciclo de correção de bug', c);
  };

  D.m04 = function () { uid = 'm04';
    var c = '';
    c += txt(20, 24, 'Uma hipótese por vez', 'tx-a');
    c += cx(20, 40, 140, 52, ['Hipótese', 'uma só']);
    c += cx(200, 40, 140, 52, ['Experimento', 'teste/seed']);
    c += cx(380, 40, 140, 52, ['Resultado', 'log real'], 'cx-b');
    c += cx(380, 150, 140, 48, ['Confirma'], 'cx-v');
    c += cx(200, 150, 140, 48, ['Descarta'], 'cx-m');
    c += seta(162, 66, 198, 66) + seta(342, 66, 378, 66);
    c += seta(450, 94, 450, 148);
    c += seta(400, 94, 300, 148);
    c += seta(198, 174, 110, 94, 'próxima', { tracejada: true, rx: 120, ry: 150, ra: 'end' });
    c += txt(20, 238, 'damageTaken no typechart.ts', 'tx-a');
    [['0', 'normal', '×1'], ['1', 'super efetivo', '×2'], ['2', 'resistente', '×0,5'], ['3', 'imune', '×0']].forEach(function (k, i) {
      c += cx(20 + i * 128, 250, 120, 66, ['~' + k[0], k[1], k[2]], i === 1 ? 'cx-v' : i === 3 ? 'cx-r' : 'cx');
    });
    c += txt(600, 24, 'Seed determinística', 'tx-a');
    c += cx(600, 40, 130, 46, ['~seed [1,2,3,4]'], 'cx-b');
    c += cx(600, 110, 130, 46, ['~seed [1,2,3,4]'], 'cx-b');
    c += cx(600, 190, 130, 46, ['~seed [9,9,9,9]'], 'cx-m');
    c += cx(780, 40, 130, 46, ['Batalha A']);
    c += cx(780, 110, 130, 46, ['Batalha A']);
    c += cx(780, 190, 130, 46, ['Outra batalha'], 'cx-m');
    c += seta(732, 63, 778, 63) + seta(732, 133, 778, 133) + seta(732, 213, 778, 213);
    c += txt(845, 102, '= mesmo log', 'tx-a', 'middle');
    c += txt(600, 280, 'Mesma seed = mesma batalha = bug reproduzível.', 'tx-p');
    return svg('m04', 930, 335, 'Hipótese por vez e seed determinística', c);
  };

  D.m05 = function () { uid = 'm05';
    var c = '';
    c += '<rect class="cx" x="20" y="20" width="300" height="290" rx="8"/>';
    c += '<rect class="cx-a" x="32" y="40" width="276" height="104" rx="6"/>';
    var l = ['---', 'name: rodar-testes', 'description: Use quando o', '  aluno pedir para testar…', '---'];
    l.forEach(function (s, i) { c += txt(44, 62 + i * 18, s, 'tx-m'); });
    c += '<rect class="cx-b" x="32" y="160" width="276" height="134" rx="6"/>';
    ['# Rodar testes com escopo', '1. Descubra o arquivo tocado', '2. Rode ./curso testar', '3. Cole a saída real', '4. Se falhar, pare e conte'].forEach(function (s, i) { c += txt(44, 184 + i * 22, s, 'tx-m'); });
    c += txt(20, 14, 'SKILL.md', 'tx-a');
    c += cx(370, 64, 170, 56, ['Frontmatter', 'quando disparar'], 'cx-a');
    c += cx(370, 200, 170, 56, ['Corpo', 'os passos'], 'cx-b');
    c += seta(310, 92, 368, 92) + seta(310, 228, 368, 228);
    c += cx(620, 30, 270, 52, ['Pedido', '"roda os testes do Scarf"']);
    c += cx(620, 120, 270, 60, ['description casa?', 'o agente compara'], 'cx-a');
    c += cx(620, 220, 270, 52, ['Carrega o SKILL.md', 'e segue os passos'], 'cx-v');
    c += seta(755, 84, 755, 118) + seta(755, 182, 755, 218, 'sim', { rx: 765, ry: 205, ra: 'start' });
    c += txt(620, 300, 'Se a description for vaga, a skill nunca dispara.', 'tx-p');
    return svg('m05', 910, 325, 'Anatomia de uma skill e como ela dispara', c);
  };

  D.m06 = function () { uid = 'm06';
    var c = '';
    c += cx(330, 20, 230, 64, ['Agente principal', 'sua sessão'], 'cx-a');
    c += cx(70, 170, 240, 84, ['code-explorer', 'contexto limpo', 'tools: Read, Grep, Glob'], 'cx-b');
    c += cx(580, 170, 240, 84, ['test-writer', 'contexto limpo', 'tools: Read, Edit, Bash'], 'cx-b');
    c += seta(360, 86, 230, 168, 'missão', { rx: 270, ry: 118, ra: 'end' });
    c += seta(250, 168, 380, 86, '', { tracejada: true });
    c += txt(330, 150, 'só a conclusão', 'tx-p', 'middle');
    c += seta(530, 86, 660, 168, 'missão', { rx: 620, ry: 118, ra: 'start' });
    c += seta(640, 168, 510, 86, '', { tracejada: true });
    c += txt(560, 150, 'só a conclusão', 'tx-p', 'middle');
    c += txt(70, 300, 'Subagent pode:', 'tx-f');
    c += cx(70, 312, 110, 36, ['~git add'], 'cx-v') + cx(190, 312, 120, 36, ['~git commit'], 'cx-v');
    c += txt(380, 300, 'Subagent nunca:', 'tx-f');
    ['checkout', 'switch', 'merge', 'push', 'pull', 'rebase', 'branch'].forEach(function (n, i) {
      var x = 380 + (i % 4) * 112, y = 312 + Math.floor(i / 4) * 46;
      c += cx(x, y, 100, 36, ['~' + n], 'cx-r') + xis(x + 88, y + 10, 5);
    });
    return svg('m06', 880, 420, 'Agente principal delegando a dois subagents', c);
  };

  D.m07 = function () { uid = 'm07';
    var c = '';
    c += cx(20, 60, 140, 60, ['Claude Code'], 'cx-a');
    c += cx(205, 60, 150, 60, ['MCP playwright', 'servidor'], 'cx-b');
    c += cx(400, 60, 140, 60, ['Navegador', 'headless']);
    c += cx(585, 60, 140, 60, ['Cliente', 'página do jogo']);
    c += cx(770, 60, 150, 60, ['Servidor local', '~localhost:8000'], 'cx-v');
    c += seta(162, 90, 203, 90, '', { dupla: true });
    c += seta(357, 90, 398, 90, '', { dupla: true });
    c += seta(542, 90, 583, 90, '', { dupla: true });
    c += seta(727, 90, 768, 90, 'ws', { dupla: true });
    c += cx(205, 200, 150, 60, ['MCP context7', 'servidor'], 'cx-b');
    c += cx(400, 200, 180, 60, ['Documentação', 'atualizada da lib']);
    c += caminho('M90,122 L90,230 L203,230', 'pergunta', 95, 180, { ra: 'start' });
    c += seta(357, 230, 398, 230, '', { dupla: true });
    c += txt(20, 300, 'MCP = um adaptador: o agente ganha mãos (navegador) e livros (docs).', 'tx-p');
    return svg('m07', 940, 315, 'Claude Code falando com servidores MCP', c);
  };

  D.m08 = function () { uid = 'm08';
    var c = '';
    c += '<line class="eixo" x1="30" y1="150" x2="880" y2="150"/>';
    c += cx(30, 70, 150, 56, ['Modelo pede', '~Bash(git push)']);
    c += cx(230, 60, 170, 76, ['PreToolUse', 'seu hook roda', 'pode bloquear'], 'cx-a');
    c += cx(450, 70, 150, 56, ['Ferramenta', 'executa']);
    c += cx(650, 60, 150, 76, ['PostToolUse', 'checa o resultado'], 'cx-b');
    c += cx(810, 175, 100, 50, ['Modelo', 'continua']);
    [105, 315, 525, 725].forEach(function (x) { c += '<circle cx="' + x + '" cy="150" r="5" class="ponta"/>'; });
    c += seta(315, 154, 315, 208, 'exit 2', { rx: 325, ry: 186, ra: 'start' });
    c += cx(215, 210, 200, 56, ['Bloqueado', 'stderr volta ao modelo'], 'cx-r');
    c += seta(525, 154, 525, 208, 'exit 0', { rx: 535, ry: 186, ra: 'start', tracejada: true });
    c += txt(470, 228, 'segue normal', 'tx-p');
    c += cx(30, 300, 400, 64, ['Pedir · AGENTS.md', 'o modelo lê e quase sempre obedece'], 'cx-m');
    c += cx(470, 300, 420, 64, ['Impedir · hook', 'código que roda toda vez, sem exceção'], 'cx-r');
    c += txt(450, 337, 'vs', 'tx-f', 'middle');
    return svg('m08', 920, 385, 'Linha do tempo de uma chamada de ferramenta com hooks', c);
  };

  D.m09 = function () { uid = 'm09';
    var c = '', passos = [
      ['Intenção', 'docs/intencao-template.md', 'brainstorming'],
      ['Spec', 'critérios de aceite', 'brainstorming'],
      ['Plano', 'tarefas de 2–5 min', 'writing-plans'],
      ['TDD por tarefa', 'subagents implementam', 'subagent-driven-development|test-driven-development'],
      ['test-gap-auditor', 'o que o teste não cobre', 'verification-before-completion'],
      ['pr-reviewer', 'revisão antes do humano', 'verification-before-completion'],
      ['PR', 'com evidência', ''],
      ['Merge humano', 'o mentor decide', '']
    ];
    passos.forEach(function (p, i) {
      var y = 20 + i * 54, x = 20 + i * 18, w = 520 - i * 36;
      c += cx(x, y, w, 42, [], i === 7 ? 'cx-v' : i === 0 ? 'cx-a' : 'cx');
      c += txt(x + 14, y + 26, p[0], 'tx-f') + txt(x + w - 14, y + 26, p[1], 'tx-p', 'end');
      if (i < 7) c += seta(280, y + 43, 280, y + 53);
      if (p[2] && passos[i - 1] && passos[i - 1][2] === p[2]) return;
      if (p[2]) {
        c += '<line class="seta-t" x1="' + (x + w + 4) + '" y1="' + (y + 21) + '" x2="600" y2="' + (y + 21) + '"/>';
        var nomes = p[2].split('|'), hh = nomes.length > 1 ? 46 : 34;
        c += cx(604, y + 21 - hh / 2, 290, hh, nomes.map(function (n) { return n; }), 'cx-b');
      }
    });
    return svg('m09', 910, 460, 'Funil de feature spec-driven com as skills de cada etapa', c);
  };

  D.m10 = function () { uid = 'm10';
    var c = '', slots = [
      ['AGENTS.md', 'as regras da casa', 'M00 · M02'],
      ['skills', 'o como-fazer reutilizável', 'M05'],
      ['subagents', 'mãos com contexto limpo', 'M01 · M06'],
      ['hooks', 'o que nunca pode acontecer', 'M08'],
      ['MCP', 'navegador e documentação', 'M07'],
      ['superpowers', 'o processo da spec ao PR', 'M09']
    ];
    slots.forEach(function (s, i) {
      var col = i % 3, row = Math.floor(i / 3), x = 20 + col * 295, y = 40 + row * 135;
      c += '<rect class="' + (i === 0 ? 'cx-a' : 'cx') + '" x="' + x + '" y="' + y + '" width="270" height="115" rx="10"/>';
      c += txt(x + 16, y + 26, 'slot ' + (i + 1) + '/6', 'tx-p') + txt(x + 254, y + 26, s[2], 'tx-a', 'end');
      c += txt(x + 16, y + 60, s[0], 'tx-f') + txt(x + 16, y + 84, s[1], 'tx-p');
      c += '<rect class="cx-v" x="' + (x + 16) + '" y="' + (y + 96) + '" width="238" height="7" rx="3.5"/>';
    });
    c += txt(20, 24, 'Seu time montado: 6 slots, todos com HP cheio', 'tx-a');
    return svg('m10', 910, 330, 'O harness completo como um time de 6', c);
  };

  /* ---------- Aulas ---------- */
  window.AULAS = [
    {
      id: 'M00', titulo: 'Primeiro dia', semana: 1,
      objetivo: 'Deixar o ambiente de pé e entender quem conversa com quem.',
      habilidade: 'Ligar o simulador local e trabalhar com um agente no terminal.',
      diagrama: D.m00, legenda: 'As setas duplas são conversa nos dois sentidos. O overlay entra no upstream por symlink, então o simulador enxerga nosso código sem a gente editar o dele.',
      conceito: [
        'O simulador é o campo de batalha. O Claude Code é seu parceiro de time. O harness é o treino que você deu a ele: regras (AGENTS.md), técnicas (skills), ajudantes (subagents), travas (hooks) e acessórios (MCP).',
        'Você manda pelo terminal. O agente lê o harness antes de agir. Tudo que é nosso fica em overlay/, e um symlink faz o simulador achar esse código como se fosse dele.'
      ],
      analogia: 'Antes da primeira batalha você confere o time, os itens e as regras do torneio. Ninguém entra em campo sem saber quais golpes cada um tem.',
      cola: [
        { t: 'Subir tudo pela primeira vez', l: 'bash', c: './comecar.sh\n./curso servidor' },
        { t: 'Abrir o cliente apontando para o servidor local', l: 'url', c: 'https://play.pokemonshowdown.com/~~localhost:8000' },
        { t: 'Abrir o agente e pedir mentoria', l: 'terminal', c: 'claude\n/mentor\n/help', n: 'Shift+Tab alterna os modos de permissão (normal, aceitar edições, plano). Comece no normal e leia o que ele pede.' },
        { t: 'Primeiro diário', l: 'bash', c: 'mkdir -p diario\ncat > diario/dia-01.md <<\'EOF\'\n# Dia 01\n## O que fiz\n- \n## O que aprendi\n- \n## Dúvida para o Gus\n- \nEOF' }
      ],
      checklist: ['Rodei ./comecar.sh sem erro', 'Servidor local subiu com ./curso servidor', 'Abri o cliente em ~~localhost:8000 e joguei uma batalha', 'Abri o claude e rodei /mentor', 'Testei Shift+Tab e sei em qual modo estou', 'Escrevi diario/dia-01.md'],
      armadilhas: [
        ['Editar dentro de upstream/', 'Parece mais rápido, mas o setup reclona e você perde tudo. O que é nosso vai em overlay/.'],
        ['Aceitar tudo no automático', 'Deixar o agente em "aceitar edições" no primeiro dia é pular a parte em que você aprende. Leia cada pedido de permissão.'],
        ['Abrir o cliente sem o servidor', 'O cliente oficial precisa do ~~localhost:8000 rodando. Sem ./curso servidor ele cai no servidor público.']
      ],
      gus: 'Meu primeiro dia em qualquer projeto é igual: subir local, quebrar algo de propósito e ver se eu sei onde olhar. Hoje eu ainda abro o agente antes do editor. Peço para ele me explicar o repositório e confiro duas ou três respostas no código. Se ele acertou, confio mais. Se errou, já sei onde ele tropeça.'
    },
    {
      id: 'M01', titulo: 'Lendo código alheio', semana: 1,
      objetivo: 'Seguir um golpe da escolha do jogador até a tela, com provas.',
      habilidade: 'Navegar num código grande e citar arquivo:linha em vez de achismo.',
      diagrama: D.m01, legenda: 'O golpe atravessa o simulador e volta ao cliente como linhas de protocolo. Item e habilidade entram como eventos no meio do caminho.',
      conceito: [
        'Ninguém lê um repositório de capa a capa. Você escolhe uma pergunta ("onde o dano é calculado?") e segue o fio. Cada parada vira uma referência arquivo:linha.',
        'O subagent code-explorer faz a varredura com contexto limpo e te devolve só o mapa. Você confere duas referências na mão antes de confiar no resto.'
      ],
      analogia: 'É assistir ao replay turno a turno: você não decora a partida, você acha o turno em que o golpe saiu e vê quem reagiu a ele.',
      cola: [
        { t: 'Pedir o mapa ao subagent', l: 'prompt', c: 'Use o subagent code-explorer para seguir o caminho de um golpe:\nda escolha do jogador até as linhas |move| e |-damage| do protocolo.\nQuero cada parada como arquivo:linha e uma frase do que acontece ali.' },
        { t: 'Achar quem calcula o dano', l: 'bash', c: 'rg -n "getDamage" upstream/pokemon-showdown/sim\nrg -n "useMove\\(" upstream/pokemon-showdown/sim/battle-actions.ts\nrg -n "\'-damage\'" upstream/pokemon-showdown/sim' },
        { t: 'Formato de referência', l: 'markdown', c: '- `sim/battle-actions.ts:123`: useMove decide se o golpe sai\n- `sim/battle.ts:456`: runEvent dispara item e habilidade', n: 'Os números acima são exemplo. Copie a linha real que o rg te mostrou.' }
      ],
      checklist: ['Pedi o mapa ao code-explorer', 'Conferi duas referências na mão', 'Achei getDamage com rg', 'Entendi onde item e habilidade entram (eventos)', 'docs/arquitetura.md tem 8+ referências arquivo:linha'],
      armadilhas: [
        ['Ler tudo do começo', 'battle.ts é enorme. Comece pela pergunta, não pelo arquivo.'],
        ['Confiar no mapa sem conferir', 'Agente também alucina número de linha. Abra pelo menos duas e veja com seus olhos.'],
        ['Buscar sem escopo', 'rg no repo inteiro traz teste, dado e cliente misturados. Aponte para sim/ ou data/.']
      ],
      gus: 'Semana passada caí num serviço que eu nunca tinha visto, com bug em produção. Não li nada inteiro. Peguei o erro, achei a string com rg, subi pela pilha e anotei cada parada com arquivo:linha no ticket. Quem pegou depois de mim continuou de onde parei, sem me chamar.'
    },
    {
      id: 'M02', titulo: 'Seu primeiro harness', semana: 1,
      objetivo: 'Entender as camadas que moldam o agente e mexer em duas delas.',
      habilidade: 'Saber em qual camada colocar cada regra: pedir, permitir ou impedir.',
      diagrama: D.m02, legenda: 'Quanto mais perto do centro, mais é conselho. Quanto mais forte a borda (hooks, permissões), mais é garantia.',
      conceito: [
        'O modelo é o mesmo para todo mundo. O que muda o comportamento é o harness em volta dele. AGENTS.md pede, settings permite ou nega, hooks impedem, skills ensinam, subagents dividem o trabalho e MCP dá ferramentas.',
        'Regra importante que não pode falhar não fica só no AGENTS.md: vira permissão ou hook.'
      ],
      analogia: 'O treinador dá a estratégia (pedir). O regulamento do torneio proíbe certos itens (negar). O juiz para a partida se alguém trapaceia (impedir).',
      cola: [
        { t: 'Onde mora cada coisa', l: 'árvore', c: '.claude/\n├── settings.json      # permissões e hooks\n├── skills/<nome>/SKILL.md\n├── agents/<nome>.md\n└── hooks/<nome>.mjs\nAGENTS.md              # regras da casa\n.mcp.json              # servidores MCP' },
        { t: 'Permitir e negar em settings.json', l: 'json', c: '{\n  "permissions": {\n    "allow": ["Bash(./curso testar:*)", "Bash(rg:*)"],\n    "deny": ["Bash(git push --force:*)", "Read(./.env)"]\n  }\n}' },
        { t: 'Testar se a trava pega', l: 'terminal', c: '# dentro do claude, peça algo que deveria ser barrado:\nrode git stash para eu sincronizar', n: 'git stash é proibido para sincronizar (regra 10). Se o agente obedece só porque leu o AGENTS.md, é pedido. Se a permissão ou o hook barra, é garantia. Veja qual dos dois aconteceu.' }
      ],
      checklist: ['Sei explicar as 6 camadas', 'Acrescentei uma regra em "Regras do time" no AGENTS.md', 'Ajustei uma permissão em .claude/settings.json', 'Testei que a permissão barra de verdade'],
      armadilhas: [
        ['Colocar tudo no AGENTS.md', 'Texto é conselho. O que não pode acontecer nunca precisa de permissão ou hook.'],
        ['Allow largo demais', '"Bash(*)" libera tudo. Seja específico no comando.'],
        ['Não testar a regra', 'Regra que você nunca viu barrar algo é regra que você não sabe se funciona.']
      ],
      gus: 'No meu time, todo incidente que envolveu agente virou uma linha no harness. Primeiro como pedido no AGENTS.md. Se repetiu, virou permissão negada. Se era grave, virou hook. A gente revisa o settings.json no PR como revisa código, porque é código.'
    },
    {
      id: 'M03', titulo: 'Primeiro bug', semana: 2,
      objetivo: 'Corrigir o PSO-101 com teste vermelho antes e verde depois.',
      habilidade: 'Fazer o ciclo completo de bug: reproduzir, testar, corrigir, provar.',
      diagrama: D.m03, legenda: 'A ordem importa. Teste escrito depois da correção não prova que pegaria o bug.',
      conceito: [
        'O relato do PSO-101 diz que algo estranho acontece com a velocidade de quem segura Choice Scarf no formato da Onboarding Cup. Seu trabalho é transformar o relato numa batalha reproduzível e num teste que falha.',
        'Só depois você mexe no código, com a menor mudança possível. O mesmo teste fica verde e vira a evidência do PR. Onde investigar: o mod em overlay/data/mods/onboarding/ e como ele difere do upstream.'
      ],
      analogia: 'Antes de culpar o item, você repete a batalha com o mesmo time e a mesma seed. Se o problema aparece toda vez, agora é fato.',
      cola: [
        { t: 'Modelo de teste do simulador', l: 'js', c: "'use strict';\nconst assert = require('../../assert');\nconst common = require('../../common');\n\nlet battle;\n\ndescribe('PSO-101', () => {\n  afterEach(() => battle.destroy());\n\n  it('descreva o comportamento esperado', () => {\n    battle = common.mod('onboarding').createBattle([[\n      { species: 'Pikachu', item: 'choicescarf', moves: ['tackle'] },\n    ], [\n      { species: 'Eevee', moves: ['tackle'] },\n    ]]);\n    battle.makeChoices();\n    assert.equal(/* valor real */ 0, /* valor esperado */ 0);\n  });\n});", n: 'O caminho do require depende de onde o arquivo mora em overlay/test/. Confira com um teste vizinho.' },
        { t: 'Rodar só o seu teste', l: 'bash', c: './curso testar' },
        { t: 'Branch e commit', l: 'bash', c: 'git switch -c fix/pso-101-velocidade-choice-scarf\ngit add overlay/\ngit commit -m "fix(mod): corrige velocidade do Choice Scarf" -m "Refs: PSO-101"' }
      ],
      checklist: ['Li o relato do PSO-101 inteiro', 'Reproduzi com batalha de seed fixa', 'Escrevi o teste e vi ficar vermelho', 'Corrigi com a menor mudança possível', 'O mesmo teste ficou verde', 'Abri PR com saída vermelha e verde no corpo'],
      armadilhas: [
        ['Corrigir antes de reproduzir', 'Você pode consertar uma coisa que não era o bug. Vermelho primeiro.'],
        ['Teste que falha pelo motivo errado', 'Erro de digitação no nome da espécie também deixa vermelho. Leia a mensagem da falha.'],
        ['Esquecer battle.destroy()', 'Batalhas vazam memória e um teste contamina o outro. Use afterEach.']
      ],
      gus: 'Eu não aceito PR de bug sem o teste vermelho colado na descrição. Não é burocracia: já aprovei correção que "funcionava" e o teste passava antes também. Ou seja, ele não testava nada. Desde então, a primeira coisa que eu olho no PR é a saída vermelha.'
    },
    {
      id: 'M04', titulo: 'Bugs em série', semana: 2,
      objetivo: 'Atacar PSO-102, PSO-103 e PSO-104 com método, um de cada vez.',
      habilidade: 'Depurar com hipóteses e seeds em vez de tentativa e erro.',
      diagrama: D.m04, legenda: 'À esquerda o método; à direita, por que a seed torna o bug repetível. Embaixo, a codificação da tabela de tipos do simulador.',
      conceito: [
        'Três relatos: Fogo contra Aço parece errado (PSO-102), o Onboarding Pulse parece curar o alvo (PSO-103) e a queimadura se comporta de forma estranha na chuva (PSO-104). Cada um ganha sua hipótese, seu experimento e seu teste.',
        'No typechart.ts, damageTaken guarda quanto o DEFENSOR sofre de cada tipo atacante: 0 = normal (×1), 1 = super efetivo (×2), 2 = resistente (×0,5), 3 = imune (×0). Repare: o número é um código, não o multiplicador. Compare o mod com upstream/pokemon-showdown/data/typechart.ts.'
      ],
      analogia: 'Você suspeita que o golpe errou por causa da precisão. Muda só a precisão e repete com a mesma seed. Se mudar duas coisas, não sabe qual resolveu.',
      cola: [
        { t: 'Batalha com seed fixa', l: 'js', c: "battle = common.mod('onboarding').createBattle({ seed: [1, 2, 3, 4] }, [[\n  { species: 'Charmander', moves: ['ember'] },\n], [\n  { species: 'Magnemite', moves: ['tackle'] },\n]]);" },
        { t: 'Contar ocorrências em várias seeds', l: 'js', c: "let vezes = 0;\nfor (let i = 1; i <= 50; i++) {\n  const b = common.mod('onboarding').createBattle({ seed: [i, i, i, i] }, times);\n  b.makeChoices();\n  if (b.log.some(l => l.startsWith('|-heal|'))) vezes++;\n  b.destroy();\n}\nconsole.log(`aconteceu em ${vezes}/50 seeds`);" },
        { t: 'Ver o log da batalha', l: 'js', c: "console.log(battle.log.join('\\n'));" },
        { t: 'Comparar com o upstream', l: 'bash', c: 'rg -n "Steel" overlay/data/mods/onboarding/\nrg -n -A 25 "^\\tsteel:" upstream/pokemon-showdown/data/typechart.ts' }
      ],
      checklist: ['Escrevi uma hipótese por bug antes de mexer', 'PSO-102 reproduzido e com teste', 'PSO-103 reproduzido e com teste', 'PSO-104 reproduzido e com teste', 'Entendi os códigos 0/1/2/3 do damageTaken', 'Os três testes de aceite passam'],
      armadilhas: [
        ['Ler damageTaken ao contrário', 'A chave é o tipo que ATACA, dentro do tipo que DEFENDE. E 2 é resistente, não "dobro".'],
        ['Mudar várias coisas ao mesmo tempo', 'Se o teste ficou verde depois de três mudanças, você não sabe qual corrigiu. Desfaça e vá uma por vez.'],
        ['Concluir com uma seed só', 'Bug que depende de sorte precisa de laço de seeds. Uma batalha limpa não prova nada.']
      ],
      gus: 'Quando chegam três bugs juntos, a tentação é achar que é uma causa só. Às vezes é. Mas eu abro um caderno, escrevo uma hipótese por linha e risco quando descarto. Parece lento. É o jeito mais rápido que eu conheço de não passar a tarde andando em círculo.'
    },
    {
      id: 'M05', titulo: 'Sua primeira skill', semana: 2,
      objetivo: 'Transformar um procedimento que você repete numa skill.',
      habilidade: 'Escrever instruções que um agente acha sozinho e segue do mesmo jeito.',
      diagrama: D.m05, legenda: 'O frontmatter decide QUANDO a skill entra; o corpo diz COMO fazer. Sem uma boa description, o corpo nunca é lido.',
      conceito: [
        'Skill é uma receita guardada. O agente lê só as descriptions de todas as skills; quando uma casa com o pedido, ele carrega o arquivo inteiro e segue os passos.',
        'Por isso a description é a parte mais importante: ela diz em que situação usar, com as palavras que alguém usaria ao pedir.'
      ],
      analogia: 'É um golpe que seu parceiro aprendeu: fica no moveset, mas só é usado quando a situação pede. Description ruim é golpe que nunca sai do menu.',
      cola: [
        { t: 'Esqueleto de SKILL.md', l: 'markdown', c: '---\nname: rodar-testes-do-mod\ndescription: Use quando o aluno pedir para testar, rodar testes ou provar que uma correção no mod onboarding funciona.\n---\n\n# Rodar testes do mod\n\n1. Descubra quais arquivos foram tocados (git status).\n2. Rode só os testes deles com ./curso testar.\n3. Cole a saída real, sem resumir.\n4. Se falhar, pare e mostre a falha antes de tentar corrigir.' },
        { t: 'Description boa vs ruim', l: 'texto', c: 'Ruim: "Ajuda com testes."\nBoa:  "Use quando pedirem para testar, rodar testes ou provar uma\n       correção no mod onboarding. Roda só os testes tocados."' },
        { t: 'Onde salvar', l: 'bash', c: 'mkdir -p .claude/skills/rodar-testes-do-mod\n$EDITOR .claude/skills/rodar-testes-do-mod/SKILL.md' }
      ],
      checklist: ['Escolhi algo que repeti pelo menos 3 vezes', 'Escrevi a description com as palavras de quem pede', 'Corpo com passos numerados e curtos', 'Testei pedindo de 2 jeitos diferentes e a skill disparou'],
      armadilhas: [
        ['Description genérica', '"Ajuda com código" casa com tudo e com nada. Diga a situação.'],
        ['Corpo virando romance', 'Passo longo vira passo pulado. Uma ação por linha.'],
        ['Não testar o disparo', 'Peça do jeito que você pediria num dia corrido. Se não carregou, a description está errada.']
      ],
      gus: 'A skill que mais uso no trabalho é boba: preparar descrição de PR no formato do time. Antes eu colava um modelo toda vez. Agora eu digo "prepara o PR" e sai igual para todo mundo. Skill boa é assim: tira uma decisão repetida da sua cabeça.'
    },
    {
      id: 'M06', titulo: 'Montando um subagent', semana: 3,
      objetivo: 'Criar um subagent com missão clara, ferramentas restritas e limites de git.',
      habilidade: 'Delegar trabalho a um agente sem perder o controle da branch.',
      diagrama: D.m06, legenda: 'Cada subagent começa do zero, faz a tarefa e devolve só a conclusão. Branch é assunto da sessão principal.',
      conceito: [
        'Subagent é um agente separado, com contexto limpo, que recebe uma missão e um conjunto pequeno de ferramentas. Ele não vê sua conversa; vê só o prompt que você escreveu.',
        'Por isso o prompt precisa ser completo: objetivo, onde olhar, o que devolver e o que é proibido. E, pela regra 9, ele nunca mexe em branch.'
      ],
      analogia: 'É trocar de parceiro no meio da batalha: quem entra não sabe o que aconteceu antes. Você precisa dizer a situação em uma frase.',
      cola: [
        { t: 'Esqueleto .claude/agents/<nome>.md', l: 'markdown', c: '---\nname: test-writer\ndescription: Escreve um teste vermelho para um relato de bug do mod onboarding. Use antes de corrigir.\ntools: Read, Grep, Glob, Edit, Bash\n---\n\nVocê escreve UM teste que reproduz o bug descrito na missão.' },
        { t: 'Prompt de missão (≈20 linhas)', l: 'markdown', c: 'Missão: escrever um teste que falha para o relato PSO-XXX.\n\nContexto:\n- Simulador em upstream/pokemon-showdown/ (não edite).\n- Mod em overlay/data/mods/onboarding/.\n- Testes do aluno em overlay/test/.\n\nPassos:\n1. Leia o relato.\n2. Ache um teste vizinho e copie o estilo.\n3. Escreva o teste com seed fixa.\n4. Rode ./curso testar e confirme que FALHA pelo motivo do relato.\n\nDevolva:\n- caminho do arquivo criado;\n- a saída real da falha (sem resumir);\n- uma frase sobre por que a falha é a do relato.\n\nNão corrija o bug. Não edite fora de overlay/test/.' },
        { t: 'Frase obrigatória sobre git', l: 'texto', c: 'Você só pode usar git add e git commit na branch atual. Nunca use git checkout, switch, merge, push, pull, rebase ou branch.' }
      ],
      checklist: ['Criei .claude/agents/<nome>.md', 'tools tem só o necessário', 'O prompt diz o que devolver', 'A frase sobre git está escrita por extenso', 'Rodei o subagent e conferi a conclusão'],
      armadilhas: [
        ['Dar todas as ferramentas', 'Subagent de leitura não precisa de Edit nem Bash. Menos ferramenta, menos estrago.'],
        ['Prompt que depende da conversa', '"Faça aquilo que falamos" não existe para ele. Escreva o contexto.'],
        ['Esquecer os limites de git', 'Um checkout no subagent troca a branch da sua sessão sem você ver. Diga por extenso.']
      ],
      gus: 'Eu uso subagent como estagiário muito rápido e sem memória. Mando três ao mesmo tempo investigar hipóteses diferentes e só leio as conclusões. A regra que aprendi apanhando: nenhum deles toca em branch. Uma vez um deu checkout sozinho e eu perdi meia hora sem entender por que meus arquivos tinham sumido.'
    },
    {
      id: 'M07', titulo: 'MCP: o agente no navegador', semana: 3,
      objetivo: 'Usar MCP para o agente jogar no cliente e medir o PSO-106 de verdade.',
      habilidade: 'Dar ferramentas externas ao agente e validar no produto, não só no teste.',
      diagrama: D.m07, legenda: 'O agente fala com servidores MCP; cada servidor fala com uma coisa do mundo real: um navegador ou uma documentação.',
      conceito: [
        'O relato do PSO-106 diz que o Leftovers parece curar mais do que deveria. Teste unitário ajuda, mas aqui vale ver a batalha no cliente: o MCP playwright deixa o agente abrir o navegador, jogar e ler o log.',
        'Leftovers cura 1/16 da vida máxima por turno. Meça a cura no log (linhas -heal) e compare com a conta. O context7 traz documentação atualizada quando você precisa de uma API que não conhece.'
      ],
      analogia: 'Até aqui você analisava o replay. Agora você entra na partida e olha o HP subir com os próprios olhos.',
      cola: [
        { t: '.mcp.json', l: 'json', c: '{\n  "mcpServers": {\n    "playwright": { "command": "npx", "args": ["-y", "@playwright/mcp@latest"] },\n    "context7": { "command": "npx", "args": ["-y", "@upstash/context7-mcp@latest"] }\n  }\n}', n: 'Compare com o .mcp.json que já está na raiz do curso antes de mudar algo.' },
        { t: 'Pedido de exemplo', l: 'prompt', c: 'Abra o cliente em localhost, monte um time com Leftovers, jogue 3 turnos e me mostre as linhas -heal do log.' },
        { t: 'Conta de 1/16', l: 'js', c: "const maxhp = 294;                 // HP máximo do Pokémon\nconst esperado = Math.floor(maxhp / 16); // 18\n// no log: |-heal|p1a: Nome|212/294|[from] item: Leftovers\n// cura = HP depois - HP antes; compare com 'esperado'" }
      ],
      checklist: ['Servidor local rodando antes do MCP', 'O agente abriu o cliente e jogou 3 turnos', 'Medi a cura nas linhas -heal', 'Calculei 1/16 da vida máxima e comparei', 'Print antes e depois no PR', 'PSO-106 com teste de aceite passando'],
      armadilhas: [
        ['Esquecer o servidor local', 'O agente abre o cliente, mas sem ./curso servidor ele joga no servidor público e o mod não existe lá.'],
        ['Confiar no número da tela', 'A barra de HP arredonda. Use o log, que traz HP exato.'],
        ['Esquecer o arredondamento', 'Math.floor muda a conta em HP ímpar. Faça a conta com o HP máximo real do Pokémon.']
      ],
      gus: 'Teste verde não é produto funcionando. No trabalho eu peço ao agente para abrir o sistema no navegador e repetir o caminho do usuário depois de toda correção de tela. Já peguei bug que o teste aprovava porque o botão estava lá, só que escondido atrás de um modal.'
    },
    {
      id: 'M08', titulo: 'Hooks e guarda-corpos', semana: 3,
      objetivo: 'Escrever um hook que impede uma ação perigosa, sempre.',
      habilidade: 'Transformar regra importante em código que roda antes da ferramenta.',
      diagrama: D.m08, legenda: 'O PreToolUse roda antes da ferramenta. Saindo com 2, a ferramenta não executa e o stderr volta para o modelo como explicação.',
      conceito: [
        'Hook é um programa seu que o Claude Code chama em momentos fixos. No PreToolUse ele recebe em JSON qual ferramenta vai rodar e com quais argumentos. Se sair com código 2, a chamada é bloqueada.',
        'É a diferença entre pedir e impedir. O AGENTS.md pede para não fazer git stash. Um hook impede.'
      ],
      analogia: 'O treinador pode pedir para não usar um item banido. O validador do torneio simplesmente não deixa o time entrar com ele.',
      cola: [
        { t: 'Registrar o hook em settings.json', l: 'json', c: '{\n  "hooks": {\n    "PreToolUse": [\n      {\n        "matcher": "Bash",\n        "hooks": [{ "type": "command", "command": "node .claude/hooks/bloqueia-stash.mjs" }]\n      }\n    ]\n  }\n}' },
        { t: 'Esqueleto em Node', l: 'js', c: "// .claude/hooks/bloqueia-stash.mjs\nlet entrada = '';\nprocess.stdin.on('data', (c) => (entrada += c));\nprocess.stdin.on('end', () => {\n  const dados = JSON.parse(entrada || '{}');\n  const cmd = dados.tool_input?.command ?? '';\n  if (/\\bgit\\s+stash\\b/.test(cmd)) {\n    console.error('Bloqueado: nada de git stash para sincronizar (regra 10). Commite ou pergunte.');\n    process.exit(2);\n  }\n  process.exit(0);\n});" },
        { t: 'Testar sem o agente', l: 'bash', c: "echo '{\"tool_name\":\"Bash\",\"tool_input\":{\"command\":\"git stash\"}}' | node .claude/hooks/bloqueia-stash.mjs; echo $?\n# esperado: mensagem no stderr e 2\n\necho '{\"tool_name\":\"Bash\",\"tool_input\":{\"command\":\"git status\"}}' | node .claude/hooks/bloqueia-stash.mjs; echo $?\n# esperado: 0" }
      ],
      checklist: ['Escolhi uma regra que não pode falhar', 'Hook novo em .claude/hooks/', 'Registrei no settings.json', 'Testei com echo | node e vi 2 e 0', 'Testei dentro do claude e vi o bloqueio'],
      armadilhas: [
        ['Sair com 1 em vez de 2', 'Código 1 é erro do hook, não bloqueio. Para impedir, é exit 2.'],
        ['Mensagem no stdout', 'O motivo do bloqueio vai no stderr; é ele que o modelo lê.'],
        ['Regex que pega demais', 'Bloquear "stash" em qualquer lugar pega até um arquivo chamado stash.md. Teste os dois lados.']
      ],
      gus: 'Temos um hook que bloqueia qualquer comando contra banco de produção sem aprovação. Nasceu depois de um susto. O AGENTS.md já pedia; o agente obedecia 99 vezes em 100. O hook existe para a centésima.'
    },
    {
      id: 'M09', titulo: 'Feature spec-driven', semana: 4,
      objetivo: 'Levar o golpe Mentor Guard da intenção ao PR, com spec e plano.',
      habilidade: 'Construir feature com processo: intenção, critérios, plano, TDD e revisão.',
      diagrama: D.m09, legenda: 'O funil afina: cada etapa reduz a ambiguidade da anterior. À direita, a skill superpowers que guia cada trecho.',
      conceito: [
        'Feature nova começa por intenção aprovada (regra 5). Dela sai uma spec com critérios de aceite testáveis; da spec, um plano com tarefas de 2 a 5 minutos.',
        'Cada tarefa vira um ciclo de TDD, que subagents podem executar. Antes do humano, test-gap-auditor procura o que o teste não cobre e pr-reviewer revisa. O merge continua humano.'
      ],
      analogia: 'Montar time para torneio: primeiro a estratégia, depois os critérios (precisa vencer tipo X), depois cada slot, testado um por um.',
      cola: [
        { t: 'Começar pela intenção', l: 'bash', c: 'cp docs/intencao-template.md docs/specs/mentor-guard-intencao.md\n$EDITOR docs/specs/mentor-guard-intencao.md' },
        { t: 'Critério de aceite', l: 'markdown', c: '- **Dado** um Pokémon com Mentor Guard no formato da Onboarding Cup\n- **Quando** ele usa o golpe no turno 1\n- **Então** <comportamento observável e testável>' },
        { t: 'Esqueleto de golpe no mod', l: 'ts', c: "// overlay/data/mods/onboarding/moves.ts\nmentorguard: {\n  num: -1001,            // negativo = golpe customizado\n  name: \"Mentor Guard\",\n  type: \"Normal\",\n  category: \"Status\",\n  basePower: 0,\n  accuracy: true,\n  pp: 10,\n  priority: 0,\n  flags: {},\n  target: \"self\",\n},", n: 'Os valores são ponto de partida. A spec aprovada decide os de verdade.' }
      ],
      checklist: ['Intenção escrita e aprovada pelo Gus', 'Spec em docs/specs/ com critérios Dado/Quando/Então', 'Plano em docs/plans/ com tarefas de 2–5 min', 'Cada tarefa com teste vermelho antes', 'Rodei test-gap-auditor', 'Rodei pr-reviewer e tratei os achados', 'Mentor Guard existe em moves.ts'],
      armadilhas: [
        ['Pular a intenção', 'Começar pelo código parece rápido até o mentor pedir outra coisa. Uma página aprovada economiza um dia.'],
        ['Critério que não dá para testar', '"Deve ser legal de usar" não é critério. Tem que virar assert.'],
        ['Tarefa grande demais', 'Tarefa de uma hora esconde três decisões. Quebre até caber em 5 minutos.']
      ],
      gus: 'Toda feature grande no meu trabalho começa com uma página de intenção que o produto aprova. Parece lento. Mas a pior semana que já tive foi construir certinho a coisa errada. Hoje eu prefiro discutir meia hora sobre uma frase do que três dias sobre um PR.'
    },
    {
      id: 'M10', titulo: 'Projeto final', semana: 4,
      objetivo: 'Fechar PSO-105 e PSO-107, criar /cupstats e apresentar o que aprendeu.',
      habilidade: 'Usar o harness inteiro com autonomia e defender suas decisões.',
      diagrama: D.m10, legenda: 'Tudo o que você montou na trilha, como um time de seis. Cada slot entrou numa missão.',
      conceito: [
        'Dois relatos fecham a trilha: o /rank aparece invertido (PSO-105, investigue overlay/server/chat-plugins/onboarding.ts) e o validador trata Dragões de um jeito estranho (PSO-107, investigue as regras do formato e o mod).',
        'Depois, uma feature pequena: o comando /cupstats. E por fim a apresentação: o que você fez, como provou e o que faria diferente.'
      ],
      analogia: 'Final do torneio: não tem golpe novo. Tem você usando bem tudo o que treinou.',
      cola: [
        { t: 'Esqueleto de chat command', l: 'ts', c: "// overlay/server/chat-plugins/onboarding.ts\nexport const commands: Chat.ChatCommands = {\n  cupstats() {\n    this.runBroadcast();\n    this.sendReplyBox(\n      '<strong>Onboarding Cup</strong><br />' +\n      'Batalhas: ' + 0 + '<br />' +\n      'Mais usado: ...'\n    );\n  },\n};" },
        { t: 'Roteiro da apresentação (5 tópicos)', l: 'texto', c: '1. O problema: um bug e a feature, em uma frase cada.\n2. Como reproduzi: seed, teste vermelho, log.\n3. O harness que montei: skill, subagent, hook, MCP.\n4. Uma decisão difícil e por que escolhi assim.\n5. O que eu faria diferente na próxima.' },
        { t: 'Responder achado de revisão que não procede', l: 'texto', c: 'Obrigado pelo ponto. Conferi em overlay/...:LINHA e não se aplica aqui:\n<motivo com prova, ex.: o teste X cobre esse caso, saída abaixo>.\nVou manter como está. Se eu deixei passar algo, me mostra o caso que quebra?' }
      ],
      checklist: ['PSO-105 reproduzido, corrigido e com teste', 'PSO-107 reproduzido, corrigido e com teste', '/cupstats responde no servidor local', 'pr-reviewer rodado; achados válidos corrigidos, descartados listados', 'Apresentação de 30 min marcada com o Gus'],
      armadilhas: [
        ['Aceitar todo achado de revisão', 'Revisor (humano ou agente) erra. Valide contra o código; corrija só o que procede e explique o resto.'],
        ['Esquecer o runBroadcast', 'Sem ele o comando com ! não aparece para a sala.'],
        ['Apresentação só de código', 'Mostre a prova: vermelho, verde, log. É isso que convence.']
      ],
      gus: 'Toda sexta eu mostro para o time o que entreguei na semana, em cinco minutos. Nunca mostro código primeiro. Mostro o problema, a prova de que estava quebrado e a prova de que não está mais. O código vem se alguém perguntar.'
    }
  ];

  window.REGRAS = [
    ['Merge é humano.', 'Branch, commit e PR você faz. Mergear é com o mentor.'],
    ['Prova antes de afirmar.', '"Passou" só com a saída real colada.'],
    ['"Não achei" exige prova.', 'Mostre a busca e por que ela acharia.'],
    ['Bug sem reprodução é boato.', 'Seed fixa e teste vermelho antes de corrigir.'],
    ['Intenção antes do código.', 'Feature nova começa no intencao-template.md aprovado.'],
    ['Teste com escopo.', './curso testar. Nunca a suíte inteira.'],
    ['CI quebrou? Suspeite do teste.', 'Não desfaça mudança intencional de colega.'],
    ['Bug ou decisão?', 'Comentário sem link é pista. Pergunte antes de mudar.'],
    ['Subagent não mexe em branch.', 'Só git add e commit, dito por extenso.'],
    ['Nada de git stash para sincronizar.', 'Commite o seu ou pergunte.'],
    ['Segredo nunca aparece.', 'Arquivo e nome da chave, nunca o valor.'],
    ['Uma pergunta bloqueante por vez.', 'O reversível, decida, anote e siga.'],
    ['Revisão antes do humano.', 'pr-reviewer primeiro; valide cada achado.']
  ];
})();
