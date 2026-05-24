# Sempre Visão Franca — Landing Page

Landing page premium estática para a **Clínica Oftalmológica Sempre Visão · Franca/SP**.
HTML/CSS/JS puros, sem build step, pronta para deploy no Vercel.

## Stack

- HTML semântico
- CSS custom (paleta cream + midnight + amber, sem framework)
- Vanilla JS (FAQ accordion, navbar scroll, smooth-scroll, reveal-on-scroll)
- Imagens reais via Unsplash
- SEO: meta description, Open Graph, Twitter Card, JSON-LD `MedicalClinic` + `Ophthalmologic`
- Acessibilidade: landmarks, `aria-label`, `prefers-reduced-motion`

## Estrutura

```
sempre-visao-site/
├── index.html
├── assets/
│   ├── styles.css      # todos os estilos + backgrounds animados (grid, orbs, aurora, dots)
│   └── script.js       # accordion, ano dinâmico, scroll, reveal
├── vercel.json         # cleanUrls + headers de cache/segurança
└── README.md
```

## Personalizando

### 1. Número do WhatsApp

Procure por `5516999999999` em `index.html` e substitua pelo número real (formato internacional, sem `+`).
A mensagem pré-preenchida já está URL-encoded para:

> "Olá! Vim pela página da sempre visao Franca e gostaria de agendar uma avaliação oftalmologica."

### 2. Telefone / endereço / horários

Edite o bloco `<section class="contact">` e o JSON-LD no `<head>` de `index.html`.

### 3. Imagens

As imagens vêm de Unsplash com `?auto=format&fit=crop&w=...`. Para usar fotos reais da clínica:

- Suba os arquivos em `assets/img/`
- Troque o `src` no HTML (use AVIF/WebP quando possível)
- Mantenha o `alt` descritivo

### 4. Cores / tipografia

Tokens em `:root` de `styles.css`:

- `--midnight`, `--midnight-deep`, `--midnight-2` — base escura
- `--amber`, `--amber-soft`, `--amber-dark` — acento dourado (íris)
- `--sage`, `--sage-soft` — acento secundário (clareza)
- `--bg`, `--bg-2`, `--bg-3` — fundos claros (cream)
- Fonte: **Inter** (Google Fonts), pesos 300–800

### 5. FAQ

Cada pergunta é um `<details>`/`<summary>`. O JS fecha as outras ao abrir uma nova — para permitir múltiplas abertas, remova o bloco `faqs.forEach` em `assets/script.js`.

## Deploy no Vercel

Sem build step. Duas formas:

### Via CLI

```bash
npm i -g vercel
cd sempre-visao-site
vercel
# em prod:
vercel --prod
```

### Via interface

1. Suba o repositório no GitHub / GitLab / Bitbucket
2. Importe em [vercel.com/new](https://vercel.com/new)
3. Framework Preset: **Other** (estático)
4. Output Directory: deixe vazio (raiz)
5. Deploy

`cleanUrls: true` remove o `.html` das URLs. `trailingSlash: false` evita redirects desnecessários.

## Breakpoints

- `>1080px` — desktop (3 colunas, hero lado a lado)
- `≤1080px` — tablet (2 colunas, hero empilhado, burger menu)
- `≤720px` — mobile (1 coluna, CTA flutuante reduzido)

## Checklist técnico

- [x] Botão WhatsApp em 6+ pontos da página (nav, hero, cada serviço, catarata, FAQ, contato, flutuante)
- [x] Botão flutuante fixo no canto inferior direito com pulse animation
- [x] JSON-LD `MedicalClinic` + `Ophthalmologic`
- [x] Open Graph + Twitter Card
- [x] Ano dinâmico no copyright
- [x] FAQ accordion com `<details>`/`<summary>`
- [x] `prefers-reduced-motion` respeitado
- [x] Lazy-loading em todas as imagens (exceto hero)
- [x] Sticky navbar com estado scrolled

## Notas de conteúdo

- A mensagem central é a **autoridade técnica + ausência de fila** para catarata
- Tom: humano, sem termos clínicos assustadores
- Preços nunca aparecem — todo CTA leva ao WhatsApp
- Imagens evitam o cliché "fundo branco hospitalar"

---

Feito em parceria com a equipe da clínica Sempre Visão · Franca/SP.
