---
name: open-pr
description: Use para abrir um pull request no fork do aluno com branch, commit convencional e evidência no corpo.
---

# Abrir PR

1. Confira a branch: `git rev-parse --abbrev-ref HEAD`. Se estiver na `main`, crie `fix/pso-xxx-assunto` ou `feat/assunto`.
2. `git status` e `git diff`: só entra o que é da tarefa. Nunca `git add -A` às cegas.
3. Commit convencional em pt-BR, com rodapé `Refs: PSO-XXX`.
4. `git push -u origin <branch>` e `gh pr create` com:
   - Título: `[PSO-XXX] Descrição curta`
   - Corpo:
     ```
     ## O que muda
     ## Como reproduzir
     ## Evidência
     (saída vermelha antes, verde depois: o fim real da saída do ./curso testar)
     ## Revisão do pr-reviewer
     (achados aceitos e descartados, com motivo)
     ```
5. Não mergeie. Mande o link para o mentor.
