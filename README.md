# Simulado da Teórica: app

App aberto (sem login) com as 170 questões, a prova completa e os treinos. HTML, CSS e JS puros, sem build. Cada ação no app é registrada por IP e aparece no painel `/admin`.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | Telas e visual do app |
| `app.js` | Funcionamento: tela inicial, painel, treino, prova, resultado e registro de uso |
| `questions.json` | As 170 questões (a resposta certa é sempre a primeira de `o`) |
| `placas.js` | Desenho das placas |
| `admin.html` | Painel com cada IP e o que ele fez no app (abre em `/admin`) |
| `api/track.js` | Recebe as ações do app e guarda por IP |
| `api/stats.js` | Entrega os dados para o painel (protegido por senha) |

## Publicar na Vercel

1. Em [vercel.com/new](https://vercel.com/new), clique em **Import** no repositório `simulado-teorica-app`.
2. **Framework Preset:** Other. Sem Build Command e sem Output Directory. Clique em **Deploy**.
3. **Banco para o registro por IP:** no projeto, abra **Storage** → **Create Database** → **Upstash for Redis** (plano grátis) → **Connect** a este projeto. A Vercel cria sozinha as variáveis `KV_REST_API_URL` e `KV_REST_API_TOKEN`.
4. **Senha do painel:** em **Settings** → **Environment Variables**, crie `ADMIN_KEY` com uma senha forte só sua.
5. Em **Deployments**, clique nos três pontinhos do último deploy → **Redeploy**, para as variáveis valerem.

Pronto: o app fica em `https://SEU-DOMINIO.vercel.app/` e o painel em `https://SEU-DOMINIO.vercel.app/admin`.

## O que é registrado

Por IP: cidade, estado e país aproximados, aparelho e navegador, primeiro e último acesso, e a linha do tempo das ações: abriu o app (com UTM e origem), clicou em Iniciar, começou treino, cada resposta (questão, acertou ou errou), começou, pausou, continuou ou entregou a prova (com a nota).

Guarda as últimas 2.000 ações de cada IP. O app avisa no rodapé que registra esse uso. Inclua isso também na sua política de privacidade (LGPD).

## Onde mudar as coisas

- **E-mail de suporte:** `SUPORTE` no começo do `app.js`.
- **Pixel do Facebook:** variável `PX` no `index.html`.
