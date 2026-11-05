# Truco dos Amigos

Jogo de **Truco Paulista** para jogar no navegador e, mais para frente, como app de celular. O projeto também serve para praticar desenvolvimento web completo e computação em nuvem.

## Status

Projeto em fase inicial. O foco atual é o **MVP**:

- Cadastro e login (autenticação própria, com sessões)
- Partida completa de Truco Paulista contra um bot
- Histórico de partidas por usuário

Fica para depois do MVP: jogo online (salas, 2x2, ranking) e app para Android/iOS.

## Estrutura do repositório

```
TrucoDosAmigos/
  frontend/   React + TypeScript + Vite (interface do jogo)
  backend/    Node + TypeScript + Express (API, autenticação e acesso ao banco)
  .github/    automações do GitHub Actions
```

Cada pasta tem o seu `package.json` e o seu `node_modules`. Rode os comandos dentro da pasta correspondente.

## Tecnologias

**Frontend**
- [React](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev) e [ESLint](https://eslint.org)

**Backend**
- [Node.js](https://nodejs.org) + [Express](https://expressjs.com) + TypeScript
- [Zod](https://zod.dev) para validar dados
- [Vitest](https://vitest.dev) e Supertest para testes
- Organização em camadas: `routers` → `schemas` → `services`

**Banco de dados**
- [MySQL](https://www.mysql.com): local durante o desenvolvimento e, depois, em um serviço de nuvem com plano gratuito

**Autenticação**
- Feita no próprio backend: senha com hash, access token (JWT) de vida curta e refresh token guardado como hash na tabela de sessões

**Nuvem (planejado)**
- [Google Cloud](https://cloud.google.com) usando a camada gratuita: backend em container e frontend como site estático
- Docker para containers e GitHub Actions para o deploy automático

**App de celular (planejado)**
- [Capacitor](https://capacitorjs.com), empacotando o mesmo site

## Como rodar

Pré-requisito: [Node.js](https://nodejs.org) instalado (o projeto foi iniciado com a v24).

```bash
git clone https://github.com/TrucoDosAmigos/TrucoDosAmigos
cd TrucoDosAmigos
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

O terminal mostra o endereço local (algo como `http://localhost:5173`).

| Comando | O que faz |
|---|---|
| `npm run dev` | Roda o jogo em desenvolvimento, com atualização ao salvar |
| `npm run build` | Confere os tipos e gera a versão final |
| `npm run preview` | Abre a versão gerada pelo `build` |
| `npm run lint` | Aponta problemas e más práticas no código |

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

O arquivo `.env` guarda configurações e segredos e **não vai para o git**. O `.env.example` mostra quais variáveis existem.

| Comando | O que faz |
|---|---|
| `npm run dev` | Roda o servidor em desenvolvimento, reiniciando ao salvar |
| `npm run build` | Compila o TypeScript para a pasta `dist/` |
| `npm start` | Roda a versão compilada |
| `npm test` | Executa os testes |

> O backend está em fase de esqueleto: as pastas existem, mas o código está sendo escrito aos poucos.

## Organização do código

**Frontend** (`frontend/src/`, planejado)

```
regras/     lógica do truco (baralho, manilha, pontos, apostas), TypeScript puro, sem React
bot/        decisões do bot
ui/         componentes React (mesa, cartas, botões)
servicos/   chamadas à API do backend
```

**Backend** (`backend/`)

```
src/
  routers/    rotas HTTP
  schemas/    validação dos dados (Zod)
  services/   regra de negócio
tests/        testes automáticos
```

A lógica do jogo fica separada da interface para poder ser reaproveitada no servidor do modo online e em um eventual app mobile.

## Como contribuir

1. Crie uma branch a partir da `main` (por exemplo `feat/baralho`).
2. Faça commits pequenos e com mensagens claras.
3. Abra um Pull Request para a `main`.
