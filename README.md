# Simulado da Teórica: app do comprador

App estático (HTML, CSS e JS puros, sem build) com as 170 questões, a prova completa e os treinos.

## Link de acesso do comprador

```
https://SEU-DOMINIO.vercel.app/acesso-mzs15t3gsm/
```

Coloque esse link na página de obrigado e no e-mail de entrega da Segurus. O endereço principal (`/`) mostra só um aviso para a pessoa procurar o link no e-mail.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `acesso-mzs15t3gsm/index.html` | Telas e visual do app |
| `acesso-mzs15t3gsm/app.js` | Funcionamento: painel, treino, prova, resultado |
| `acesso-mzs15t3gsm/questions.json` | As 170 questões (a resposta certa é sempre a primeira de `o`) |
| `acesso-mzs15t3gsm/placas.js` | Desenho das placas |
| `index.html` | Aviso no endereço principal |
| `vercel.json`, `robots.txt` | Configuração da Vercel e bloqueio de buscadores |

## Publicar na Vercel

1. Em [vercel.com/new](https://vercel.com/new), clique em **Import** no repositório `simulado-teorica-app`.
2. **Framework Preset:** Other. Sem Build Command e sem Output Directory.
3. **Deploy.**

## Onde mudar as coisas

- **E-mail de suporte:** `SUPORTE` no começo do `app.js` e no `index.html` da raiz.
- **Pixel do Facebook:** variável `PX` no `acesso-mzs15t3gsm/index.html`.
- **Trocar o link secreto:** renomeie a pasta `acesso-mzs15t3gsm` e ajuste o caminho no `vercel.json`.
