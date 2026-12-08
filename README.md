# 🎬 TeleMax

## Sobre o projeto

O TeleMax é um catálogo de filmes desenvolvido como projeto do curso de Desenvolvimento de Sistemas. O sistema permite visualizar e gerenciar filmes por meio de uma interface moderna e tecnológica, com identidade visual nas cores azul e prata.

## Funcionalidades

- Listar filmes cadastrados.
- Cadastrar novos filmes.
- Atualizar informações dos filmes.
- Excluir filmes.
- Visualizar informações e detalhes dos filmes.
- Página administrativa para gerenciamento do catálogo.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Node.js
- Express
- MySQL
- Thunder Client

## Estrutura do projeto

```text
geekstore/
│
├── frontend/
│   ├── index.html
│   ├── admin.html
│   ├── css/
│   │   ├── style.css
│   │   └── admin.css
│   ├── js/
│   │   ├── script.js
│   │   └── admin.js
│   └── img/
│       ├── logo.png
│       └── banner.png
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── schema.sql
│
├── documentacao/
│   └── wireframe.png
│
├── .gitignore
└── README.md
```

## Banco de dados

**Nome:** `db_geekstore`

**Tabela:** `filmes`

Campos utilizados:

- id
- nome
- categoria
- descricao
- estudio
- duracao
- imagem_url
- data_lancamento
- classificacao
- data_cadastro

## Como executar o projeto

1. Abra a pasta `geekstore` no VS Code.
2. Abra o MySQL Workbench.
3. Execute o arquivo `schema.sql` para criar o banco de dados e a tabela.
4. Abra o terminal na pasta `backend`.
5. Instale as dependências:

```bash
npm install
```

6. Configure a conexão com o banco de dados MySQL.
7. Inicie o servidor:

```bash
node server.js
```

8. Abra o arquivo `frontend/index.html` no navegador.

## Rotas da API

As rotas utilizadas no projeto são:

| Método | Rota | Funcionalidade |
|---|---|---|
| GET | `/listar` | Listar filmes |
| POST | `/cadastrar` | Cadastrar filme |
| PUT | `/atualizar/:id` | Atualizar filme |
| DELETE | `/deletar/:id` | Excluir filme |

## Testes com Thunder Client - Print dos testes

Os testes da API foram realizados utilizando a extensão Thunder Client no Visual Studio Code.

### 1. Listar filmes
![Listar](/img/listarfilmes.png)


### 2. Cadastrar filme
![Cadastrar](/img/cadastrarfilme.png)

### 3. Atualizar filme
![atualizar](/img/atualizarfilme.png)

### 4. Excluir filme
![Excluir](/img/deletarfilme.png)


## Objetivo

O projeto tem como objetivo colocar em prática os conhecimentos adquiridos no curso de Desenvolvimento de Sistemas, trabalhando com desenvolvimento web, integração com banco de dados e operações CRUD.


