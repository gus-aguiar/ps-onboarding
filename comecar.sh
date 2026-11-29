#!/usr/bin/env bash
# Começa o curso: confere as ferramentas, baixa o simulador numa versão fixa,
# liga o nosso overlay e abre a primeira missão.
set -euo pipefail
cd "$(dirname "$0")"

UPSTREAM_REPO="https://github.com/smogon/pokemon-showdown.git"
UPSTREAM_SHA="118e8f7f55c0e7723f3cf52872ec30d795948684"
PS="upstream/pokemon-showdown"

verde() { printf '\033[32m%s\033[0m\n' "$*"; }
amarelo() { printf '\033[33m%s\033[0m\n' "$*"; }
vermelho() { printf '\033[31m%s\033[0m\n' "$*" >&2; }

echo
echo "  Bem-vindo ao time. Vou preparar sua máquina. Leva uns minutos."
echo

# 1. Ferramentas
falta=0
for cmd in git node npm; do
  if ! command -v "$cmd" >/dev/null 2>&1; then vermelho "Falta: $cmd"; falta=1; fi
done
if [ "$falta" = 1 ]; then
  vermelho "Instale o que falta e rode ./comecar.sh de novo. Node 22 ou mais novo: https://nodejs.org"
  exit 1
fi
node -e 'const [M]=process.versions.node.split(".").map(Number); if (M<22) { console.error("Node "+process.versions.node+" é antigo: o simulador pede 22 ou mais novo."); process.exit(1) }'
verde "✓ git, node $(node -v), npm"

if command -v claude >/dev/null 2>&1; then
  verde "✓ Claude Code"
else
  amarelo "! Claude Code não encontrado. Instale com: npm install -g @anthropic-ai/claude-code"
  amarelo "  O curso funciona sem ele até a M00, mas a partir daí ele é seu par de programação."
fi
command -v gh >/dev/null 2>&1 && verde "✓ GitHub CLI" || amarelo "! GitHub CLI (gh) não encontrado. Você vai precisar dele para abrir PRs: https://cli.github.com"

# 2. Simulador numa versão fixa
if [ ! -d "$PS/.git" ]; then
  echo "→ Baixando o Pokémon Showdown (versão ${UPSTREAM_SHA:0:7})..."
  mkdir -p "$PS"
  git -C "$PS" init -q
  git -C "$PS" remote add origin "$UPSTREAM_REPO"
  git -C "$PS" fetch -q --depth 1 origin "$UPSTREAM_SHA"
  git -C "$PS" checkout -q FETCH_HEAD
fi
verde "✓ Simulador em $PS"

# 3. Overlay: o que é nosso entra por symlink, o resto fica intocado
node .curso/curso.mjs ligar-overlay

# 4. Dependências e build
if [ ! -d "$PS/node_modules" ]; then
  echo "→ Instalando dependências (npm install)..."
  (cd "$PS" && npm install --no-audit --no-fund --loglevel=error)
fi
echo "→ Compilando..."
(cd "$PS" && node build >/dev/null)
verde "✓ Build ok"

# 5. Tudo pronto
node .curso/curso.mjs iniciar
