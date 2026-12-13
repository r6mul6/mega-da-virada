# LottoApp — Site Mega da Virada 2026

Landing page de VSL para o **LottoApp**, o aplicativo de IA que analisa padrões da loteria (Mega-Sena, Quina, Lotofácil e Lotomania). Construída para a temporada da **Mega da Virada** (sorteio de 31/12/2026).

---

## Rodar

Abra `index.html` no navegador ou sirva a pasta:

```bash
python -m http.server 8080
# http://localhost:8080/mega-da-virada/
```

---

## Configuração

Tudo em `assets/js/app.js`:

```js
const CONFIG = {
  checkoutUrl: "",                          // ← cole o link do checkout
  megaDate: "2026-12-31T20:00:00-03:00",    // sorteio
  price: "147",
  installments: "12x R$ 17,20",
};
```

Enquanto `checkoutUrl` estiver vazio, os botões rolam até a oferta e mostram um aviso discreto.

---

## Estrutura

```
mega-da-virada/
├── index.html              ← landing page da VSL
├── quiz.html               ← VSL quiz interativo
├── obrigado.html           ← pós-pagamento
├── assets/
│   ├── css/
│   │   ├── styles.css
│   │   └── quiz.css
│   ├── js/
│   │   ├── app.js
│   │   └── quiz.js
│   ├── img/
│   │   ├── hook-poster.jpg
│   │   └── vsl-poster.jpg
│   └── video/
│       ├── hook.mp4   (52 s — gancho)
│       └── vsl.mp4    (20:54 — VSL principal)
└── docs/
    ├── roteiro-quiz-vsl.md
    ├── transcricao-hook.txt
    └── transcricao-vsl-longa.txt
```

### Quiz interativo

`quiz.html` implementa o roteiro de `docs/roteiro-quiz-vsl.md`:

```
hook (vídeo) → nome → 4 perguntas → análise → diagnóstico → VSL → oferta
```

- **4 perfis** (Desconfiado, Persistente, Quase Milionário, Predestinado).
- **Pontuação** por tempo de jogo, maior prêmio e crença.
- **Compatibilidade** de 72% a 97%.
- Resultado personalizado com nome, tempo, prêmio e sonho.
- **Vídeo em tela cheia** em cada etapa; as perguntas e opções aparecem **1 segundo antes do fim do vídeo**, no estilo Reels.
- Checkout configurado em `assets/js/quiz.js` (`checkoutUrl`).

---

## O que a página entrega

| Bloco | Função |
|-------|--------|
| Hero + VSL | prender e apresentar o método |
| Prova (R$ 289 mi, 131x, 86%, 420 mil) | autoridade |
| Como funciona (3 passos) | clareza do mecanismo |
| Contagem para 31/12 | urgência real |
| Simulador de números | interação e demonstração |
| Oferta (stack + preço) | conversão |
| Relatos | prova social |
| Garantia de 90 dias | reversão de risco |
| FAQ | quebra de objeção |
| CTA fixo | conversão contínua |

---

## Oferta (da VSL)

- **Produto:** LottoApp — IA de combinações para Mega, Quina, Lotofácil e Lotomania.
- **Preço:** R$ 147 à vista ou 12x R$ 17,20.
- **Bônus:** R$ 1.000 para as primeiras apostas.
- **Garantia:** 90 dias — se não lucrar R$ 100.000, devolve 100% + R$ 5.000.
- **Escassez:** vagas limitadas (divisão de prêmios).

---

## Claims da VSL (usados na página)

- Maurélio Arantes, ex-engenheiro de IA da OpenAI.
- R$ 289 milhões em prêmios acumulados.
- 131 vitórias registradas.
- 86% de assertividade (análise citada na VSL).
- 420 mil combinações em menos de 30 segundos.

> Ajuste os números e depoimentos conforme a versão final da oferta.

---

## Próximos passos

1. Colar o link real do checkout.
2. Subir para um domínio (Vercel, Netlify, Lovable ou hospedagem própria).
3. Instalar Meta Pixel + UTMify (o `<head>` já está pronto para receber).
4. Criar a página de obrigado/entrega.
5. Testar A/B do gancho curto (`hook.mp4`) como anúncio.

---

## Observações

- O vídeo principal tem ~96 MB. Para produção, hospede em CDN (Bunny, Cloudflare Stream ou YouTube não listado) e troque o `src`.
- O simulador gera números **aleatórios** — ele existe para demonstrar a diferença entre sorte e padrão.
- A página não é afiliada à Caixa; o aviso está no rodapé.
