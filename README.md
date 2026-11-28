# NodeMongo

Aplicação web em **Express + MongoDB** feita para a matéria de desenvolvimento
web. Ela consulta uma cidade a partir de um **CEP** (via API pública do
[ViaCEP](https://viacep.com.br)) e guarda/lista cidades com suas temperaturas no
MongoDB. As páginas são renderizadas com **EJS**.

## :package: Requisitos

- **Node.js 18+**
- **MongoDB** rodando localmente (ou uma URI remota)

## :rocket: Como rodar

```sh
npm install
cp .env.example .env      # ajuste MONGODB_URI e PORT se precisar
npm start                 # ou: npm run dev (com reload automático)
```

Suba o MongoDB antes (exemplo local):

```sh
mongod --dbpath <caminho-para-os-dados>
```

A aplicação sobe em `http://localhost:3000` por padrão.

## :compass: Rotas principais

| Rota | Método | Descrição |
| --- | --- | --- |
| `/` | GET | Página inicial |
| `/cidadelist` | GET | Lista as cidades cadastradas |
| `/procuracidade` | GET | Formulário para buscar por CEP |
| `/searchcidade` | POST | Busca a cidade do CEP no ViaCEP e procura no banco |
| `/newcidade` | GET | Formulário para cadastrar uma cidade |
| `/addcidade` | POST | Cadastra uma cidade |

## :wrench: Configuração

Toda a configuração fica no `.env`:

- `MONGODB_URI` — string de conexão do MongoDB (padrão: `mongodb://127.0.0.1:27017/prova`)
- `PORT` — porta do servidor (padrão: `3000`)
