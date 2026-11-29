---
name: triage-issue
description: Use quando chegar um relato de bug vago (de jogador, suporte ou issue) para transformá-lo em uma issue reproduzível antes de mexer em código.
---

# Triagem de relato

Relato de usuário é uma pista. Seu trabalho é transformá-lo em fato.

Preencha, nesta ordem, num comentário da issue ou no diário:
1. **Relato original**, copiado sem editar.
2. **O que dá para afirmar**: formato, geração, item/golpe/condição envolvidos.
3. **O que falta**: perguntas que você faria ao jogador (no máximo 3).
4. **Comportamento esperado**, com fonte (dado da Gen 9 em `upstream/.../data/`, teste oficial, documentação).
5. **Passos de reprodução** com seed e time.
6. **Onde provavelmente mora**, com arquivo:linha conferido.
7. **Severidade**: P1 quebra batalha, P2 resultado errado, P3 incômodo.

Não proponha correção aqui. Triagem termina na reprodução.
