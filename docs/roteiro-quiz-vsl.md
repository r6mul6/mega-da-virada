# Roteiro — VSL Quiz Interativo · LottoApp Mega da Virada

> Baseado na VSL do LottoApp (Maurélio Arantes). O quiz existe para criar compromisso, personalizar o diagnóstico e levar o visitante à VSL com o desejo já aceso.
>
> **Fluxo:** gancho em vídeo → 4 perguntas → análise → diagnóstico → VSL → oferta.

---

## 1. Visão geral

| Item | Valor |
|------|-------|
| Nome do quiz | **Diagnóstico da Sorte** |
| Duração | 60–90 segundos até o resultado |
| Interações | nome + 4 perguntas |
| Personalização | tempo de jogo, maior prêmio, sonho, crença |
| Resultado | 4 perfis + % de compatibilidade |
| Destino | VSL do LottoApp → oferta R$ 147 |
| Objetivo | fazer o visitante chegar na VSL já "diagnosticado" |

**Princípio:** cada pergunta é um microcompromisso. No fim, a oferta não é um produto novo — é a **continuação do diagnóstico**.

---

## 2. Fluxo

```
Tela 0  Gancho (vídeo 52s)  →  CTA "Fazer o teste"
Tela 1  Nome                →  "Continuar"
Tela 2  Q1 — tempo de jogo  →  escolha
Tela 3  Q2 — maior prêmio   →  escolha
Tela 4  Q3 — sonho          →  escolha
Tela 5  Q4 — crença         →  escolha
Tela 6  Análise (animação)  →  automático
Tela 7  Diagnóstico         →  CTA "Ver meus números"
Tela 8  VSL                 →  vídeo principal
Tela 9  Oferta              →  checkout
```

---

## 3. Roteiro tela a tela

### TELA 0 · GANCHO — vídeo `hook.mp4` (52 s)

**Na tela**
- Eyebrow: `MEGA DA VIRADA 2026`
- Título: `Descubra em 60 segundos se você tem o perfil que a IA da loteria procura.`
- Sub: `Responda 4 perguntas. No final, você recebe o seu diagnóstico — e os números que a IA calcularia para você.`
- Player com `hook.mp4` (o vídeo de 52 s que você já tem).
- Botão: `FAZER O TESTE AGORA`
- Microcopy: `Teste gratuito · 4 perguntas · Resultado imediato`

**Variação de voz para o gancho (se quiser regravar)**
```
[low, serious] O sistema de loteria é feito para você perder. [pause] Mas um ex-engenheiro da OpenAI descobriu uma brecha. [pause] E antes de te mostrar, eu preciso saber uma coisa: [pause] você tem o perfil que a IA procura? [pause] Responda quatro perguntas. O resultado pode mudar o seu 2027.
```

**Interação:** clique → Tela 1.

---

### TELA 1 · NOME

**Na tela**
- Eyebrow: `PASSO 1 DE 5 · IDENTIFICAÇÃO`
- Título: `Me diz o seu nome. Eu não abro diagnóstico de desconhecido.`
- Sub: `O que eu vou te mostrar é sobre você. E eu não erro o alvo.`
- Campo: `Seu primeiro nome`
- Botão: `ABRIR MEU DIAGNÓSTICO`
- Microcopy: `Ninguém está vendo. E eu não guardo o que você escrever.`

**Fala da Larissa**
```
[softly] Antes de começar... [pause] me diz o seu nome. [pause] Porque o que eu vou te mostrar não serve para todo mundo. [pause] Serve para quem tem coragem de olhar.
```

**Interação:** nome + clique → Tela 2. Se vazio, usa "você".

**Tracking:** `quiz_name`

---

### TELA 2 · Q1 — TEMPO DE JOGO

**Na tela**
- Eyebrow: `PASSO 2 DE 5 · O TAMANHO DO VÍCIO`
- Título: `Há quanto tempo você joga dinheiro na loteria?`
- Sub: `Não mente. O tamanho do seu prejuízo define o tamanho do seu próximo acerto.`
- Opções:
  1. `Nunca joguei — ainda`
  2. `Comecei faz pouco tempo`
  3. `Jogo há anos e não paro`
  4. `Jogo desde sempre. É vício.`

**Fala da Larissa**
```
[serious] Há quanto tempo você joga na loteria? [pause] E não mente pra mim. [pause] Eu preciso saber o tamanho do seu vício. [pause] É isso que vai dizer se você está pronto.
```

**Interação:** escolha → avança automaticamente após 300 ms.

**Tracking:** `quiz_q1`

---

### TELA 3 · Q2 — MAIOR PRÊMIO

**Na tela**
- Eyebrow: `PASSO 3 DE 5 · O SEU HISTÓRICO`
- Título: `Qual foi o maior prêmio que você já ganhou?`
- Sub: `Pode ser o trocado que você esconde da família. Eu quero a verdade.`
- Opções:
  1. `Nunca ganhei nada. Só prejuízo.`
  2. `Uns trocados que nem conto.`
  3. `O suficiente pra acreditar que dá.`
  4. `Um prêmio que me deu esperança.`

**Fala da Larissa**
```
[low] Qual foi o maior prêmio que você já ganhou? [pause] Pode ser aquele trocado que você não conta pra ninguém. [pause] Eu quero a verdade.
```

**Tracking:** `quiz_q2`

---

### TELA 4 · Q3 — SONHO

**Na tela**
- Eyebrow: `PASSO 4 DE 5 · O SEU SONHO`
- Título: `Se a IA te entregasse os números certos hoje, o que você resolveria primeiro?`
- Sub: `Não pense no que é bonito. Pense no que te tira o sono.`
- Opções:
  1. `As dívidas que me sufocam.`
  2. `A casa que eu prometi pra minha família.`
  3. `Parar de trabalhar pra outros.`
  4. `Tirar minha família do aperto.`

**Fala da Larissa**
```
[seductive] Se a IA te entregasse os números certos hoje... [pause] qual seria o primeiro sonho que você realizaria? [pause] O primeiro. [pause] Não o segundo. [pause] O que você pensa antes de dormir.
```

**Tracking:** `quiz_q3`

---

### TELA 5 · Q4 — CRENÇA

**Na tela**
- Eyebrow: `PASSO 5 DE 5 · A SUA CRENÇA`
- Título: `Você acredita que existe um padrão nos sorteios?`
- Sub: `Cuidado. A sua resposta diz se você vai continuar perdendo.`
- Opções:
  1. `Sempre desconfiei que existe.`
  2. `Sempre achei que era só sorte.`
  3. `Nunca parei pra pensar. Só joguei.`

**Fala da Larissa**
```
[whispers] Última pergunta. [pause] Você acredita que existe um padrão nos sorteios? [pause] Pensa bem. [pause] A sua resposta diz tudo sobre você.
```

**Tracking:** `quiz_q4`

---

### TELA 6 · ANÁLISE

**Na tela**
- Título: `Analisando o seu perfil…`
- Sub: `Não saia. Eu estou vendo algo que você não vê.`
- Barra de progresso animada de 0 a 100 em ~4 segundos.
- Textos que trocam:
  1. `Cruzando 420.000 combinações…`
  2. `Comparando com 20 anos de sorteios…`
  3. `Encontrando o padrão que ninguém te mostrou…`
  4. `Quase lá. Eu já sei quem você é.`
- Ao final: `Diagnóstico pronto.`

**Fala da Larissa**
```
[low] Calma... [pause] deixa eu olhar o seu perfil. [pause] Quatrocentas e vinte mil combinações. [pause] Vinte anos de sorteios. [pause] E agora... [pause] eu sei quem você é.
```

**Sem interação.** Avança automaticamente.

**Tracking:** `quiz_analyzing`, `quiz_result`

---

### TELA 7 · DIAGNÓSTICO

**Na tela**
- Eyebrow: `DIAGNÓSTICO PRONTO`
- Título: `{nome}, o seu perfil é:`
- Nome do perfil em destaque: **{perfil}**
- Compatibilidade: **{percent}%** com o método LottoApp.
- Texto personalizado (ver seção 5).
- Fecho: `O seu objetivo — {sonho} — é o que torna cada acerto diferente.`
- Botão: `VER MEUS NÚMEROS AGORA`
- Microcopy: `O vídeo abaixo explica como a IA chegou nesse resultado.`

**Interação:** clique → Tela 8.

**Tracking:** `quiz_result_{perfil}`, `quiz_cta`

---

### TELA 8 · VSL

**Na tela**
- Título: `Assista antes de ver os números`
- Player com `vsl.mp4` (a VSL principal de 20:54).
- Botão abaixo (aparece após 5 s): `QUERO MEU ACESSO`
- Microcopy: `Vídeo liberado por tempo limitado · Mega da Virada 2026`

**Interação:** vídeo → oferta.

**Tracking:** `vsl_play`, `vsl_complete`

---

### TELA 9 · OFERTA

**Na tela**
- Eyebrow: `ACESSO LIBERADO`
- Título: `{nome}, o seu acesso ao LottoApp está pronto.`
- Stack:
  1. LottoApp completo — R$ 997
  2. Atualizações e novos jogos — incluso
  3. Suporte 24h — incluso
  4. Bônus: R$ 1.000 para as primeiras apostas
  5. Garantia de 90 dias + R$ 5.000
- Preço: `De R$ 997 por R$ 147` · `ou 12x R$ 17,20`
- CTA: `GARANTIR MINHA VAGA`
- Escassez: `Vagas limitadas para não dividir os prêmios.`

**Tracking:** `offer_view`, `checkout_click`

---

## 4. Lógica de pontuação

Cada resposta vale pontos. O total define o perfil e a compatibilidade.

| Pergunta | Opção | Pontos |
|----------|-------|--------|
| Q1 — tempo | Nunca joguei | 0 |
| | Menos de 1 ano | 1 |
| | 1 a 5 anos | 2 |
| | Mais de 5 anos | 3 |
| Q2 — prêmio | Nunca ganhei | 0 |
| | Até R$ 50 | 1 |
| | R$ 50 a R$ 500 | 2 |
| | Mais de R$ 500 | 3 |
| Q4 — crença | Não, é só sorte | 0 |
| | Nunca parei para pensar | 1 |
| | Sim, sempre desconfiei | 2 |

**Total: 0 a 8.**

| Faixa | Perfil | Compatibilidade |
|-------|--------|-----------------|
| 0–2 | O Desconfiado | 72% |
| 3–5 | O Persistente | 84% |
| 6–7 | O Quase Milionário | 91% |
| 8 | O Predestinado | 97% |

> A compatibilidade é simbólica, mas dá ao visitante a sensação de progresso e de "falta pouco".

---

## 5. Copy dos perfis

### Perfil 1 · O Desconfiado (0–2)

> "{nome}, você não acredita que exista padrão — e faz sentido. Até hoje, a loteria te deu poucas razões para acreditar. Mas tem um detalhe: você nunca jogou com dados. Jogou no palpite, no aniversário, no 'vai que'. O LottoApp não pede fé. Ele cruza 420 mil combinações e mostra o que os seus olhos não veem. O seu próximo passo é ver os números."

**Fecho:** "Você não precisa acreditar. Precisa olhar."

### Perfil 2 · O Persistente (3–5)

> "{nome}, você joga há {tempo} e o seu maior prêmio foi {premio}. Isso não é falta de sorte: é falta de padrão. Você já faz a parte mais difícil, que é tentar. O que falta é a IA que encontra onde o sorteio se repete. Você não precisa jogar mais. Precisa jogar certo."

**Fecho:** "Você já provou que tenta. Agora prove com método."

### Perfil 3 · O Quase Milionário (6–7)

> "{nome}, você já sentiu o gostinho de ganhar — e é por isso que dói. Você sabe que é possível. O que separa você dos prêmios grandes não é sorte, é volume de análise. O LottoApp faz em 30 segundos o que você levaria anos para calcular à mão."

**Fecho:** "Você já chegou perto. Imagina com a IA do seu lado."

### Perfil 4 · O Predestinado (8)

> "{nome}, você joga, já ganhou e acredita que existe padrão. Você está pronto. O que falta é a ferramenta certa. O LottoApp foi feito para pessoas como você: que já entenderam o jogo e só precisam da IA para ver o que ninguém vê."

**Fecho:** "Você está a um passo. O passo é a ferramenta."

---

## 6. Oferta (mesma da VSL)

| Item | Valor |
|------|-------|
| LottoApp completo (Mega, Quina, Lotofácil, Lotomania) | R$ 997 |
| Atualizações e novos jogos | incluso |
| Suporte 24h | incluso |
| Bônus: R$ 1.000 para primeiras apostas | R$ 1.000 |
| Garantia de 90 dias + R$ 5.000 | incluso |
| **Preço** | **R$ 147** ou **12x R$ 17,20** |

**Garantia:** se não lucrar pelo menos R$ 100.000 em 90 dias, devolve 100% + R$ 5.000.

---

## 7. Ganchos A/B

1. **O perfil:** "Descubra em 60 segundos se você tem o perfil que a IA da loteria procura."
2. **A culpa:** "Você não ganha na loteria porque joga errado. Responda 4 perguntas e entenda."
3. **A prova:** "Um ex-engenheiro da OpenAI ganhou 131 vezes. Responda e veja se você se encaixa no método dele."
4. **O espelho:** "Quanto você já deixou na loteria? A resposta pode explicar o seu próximo ano."
5. **A urgência:** "A Mega da Virada é em 31 de dezembro. Descubra o seu perfil antes do sorteio."

---

## 8. Tracking

| Evento | Quando |
|--------|--------|
| `quiz_start` | clique em "Fazer o teste" |
| `quiz_name` | nome enviado |
| `quiz_q1` … `quiz_q4` | resposta de cada pergunta |
| `quiz_analyzing` | início da análise |
| `quiz_result` | diagnóstico exibido (com `perfil`, `percent`) |
| `quiz_cta` | clique em "Ver meus números" |
| `vsl_play` | início da VSL |
| `vsl_complete` | fim da VSL |
| `offer_view` | oferta exibida |
| `checkout_click` | clique no checkout |
| `purchase` | compra aprovada |

---

## 9. Observações de produção

- O quiz não precisa de novos vídeos: usa `hook.mp4` no início e `vsl.mp4` depois do diagnóstico.
- Se quiser gravar micro-vídeos de 5–8 s entre perguntas, use o mesmo cenário da VSL (Maurélio, escritório, luz quente) e as falas curtas:
  - após Q1: `Isso muda tudo.`
  - após Q2: `Agora eu entendo.`
  - após Q4: `O seu perfil está quase pronto.`
- O resultado deve aparecer em menos de 1 segundo após a animação — nada de espera artificial longa.
- No mobile, os botões de opção devem ter no mínimo 48 px de altura.
- O nome do perfil deve ser o elemento mais visível da tela de diagnóstico.
