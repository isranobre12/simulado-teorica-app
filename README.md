# Simulado da Teórica: app

App aberto: quem tiver o link abre, clica em **Iniciar teste** e faz um teste igual ao do Detran (30 questões, 60 minutos, aprovação com 20 acertos). No final aparece a nota, o acerto por matéria e a correção de cada erro. Sem login, sem senha, sem banco de dados.

HTML, CSS e JS puros, sem build.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | Telas e visual |
| `app.js` | Funcionamento do teste |
| `questions.json` | As 170 questões (a resposta certa é sempre a primeira de `o`) |
| `placas.js` | Desenho das placas |

## Publicar na Vercel

1. Em [vercel.com/new](https://vercel.com/new), clique em **Import** no repositório `simulado-teorica-app`.
2. **Framework Preset:** Other. Sem Build Command e sem Output Directory.
3. **Deploy.** O link do app é o endereço que a Vercel mostrar (por exemplo `https://simulado-teorica-app.vercel.app`).

## Onde mudar as coisas

- **E-mail de suporte:** `SUPORTE` no começo do `app.js`.
- **Pixel do Facebook:** variável `PX` no `index.html`.
