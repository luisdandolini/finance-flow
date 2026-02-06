# 💰 Finance Flow

API REST para gerenciamento de finanças pessoais, permitindo controle de despesas, usuários e categorias.

## 📋 Sobre o Projeto

Finance Flow é uma aplicação backend desenvolvida para estudos de Node.js, Express, PostgreSQL e Docker. O sistema permite gerenciar usuários, categorias de gastos e despesas pessoais de forma organizada.

## 🚀 Tecnologias

- **Node.js** v22.16.0
- **Express** v5.2.1
- **PostgreSQL** v18
- **Docker** (containerização do banco)
- **dotenv** (gerenciamento de variáveis de ambiente)
- **Yarn** (gerenciador de pacotes)

## ✨ Funcionalidades

- ✅ CRUD completo de Usuários
- ✅ CRUD de Categorias
- ✅ CRUD de Despesas
- ✅ Relacionamento entre Despesas, Usuários e Categorias
- ✅ Validação de dados
- ✅ Tratamento de erros
- ✅ Suporte a UUID

## 📁 Estrutura do Projeto

```
finance-flow/
├── src/
│   ├── app/
│   │   ├── controllers/
│   │   │   ├── UserController.js
│   │   │   ├── CategoryController.js
│   │   │   └── ExpenseController.js
│   │   ├── repositories/
│   │   │   ├── UsersRepository.js
│   │   │   ├── CategoriesRepository.js
│   │   │   └── ExpensesRepository.js
│   │   └── middlewares/
│   │       └── errorHandler.js
│   ├── database/
│   │   ├── index.js
│   │   └── schema.sql
│   ├── routes/
│   │   └── index.js
│   └── index.js
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 🔧 Pré-requisitos

Antes de começar, você precisa ter instalado:

- [Node.js](https://nodejs.org/) v22 ou superior
- [Docker](https://www.docker.com/)
- [Yarn](https://yarnpkg.com/) ou npm

## ⚙️ Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/finance-flow.git
cd finance-flow
```

### 2. Instale as dependências

```bash
yarn install
# ou
npm install
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
DB_HOST=localhost
DB_PORT=5433
DB_USER=luisfernando
DB_PASSWORD=root
DB_NAME=finance_flow
```

### 4. Suba o container do PostgreSQL

```bash
docker run --name finance-db \
  -e POSTGRES_USER=luisfernando \
  -e POSTGRES_PASSWORD=root \
  -e POSTGRES_DB=finance_flow \
  -p 5433:5432 \
  -d postgres:latest
```

### 5. Crie as tabelas do banco

Conecte no container:

```bash
docker exec -it finance-db psql -U luisfernando -d finance_flow
```

Execute o SQL:

```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS expenses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  value DECIMAL(10,2) NOT NULL,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  category_id UUID NOT NULL,
  user_id UUID NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  FOREIGN KEY(category_id) REFERENCES categories(id) ON DELETE CASCADE,
  FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

Digite `\q` para sair.

### 6. Inicie o servidor

```bash
yarn dev
# ou
npm run dev
```

O servidor estará rodando em `http://localhost:3000`

## 📡 Endpoints da API

### 👤 Users

| Método | Endpoint     | Descrição               |
| ------ | ------------ | ----------------------- |
| GET    | `/users`     | Lista todos os usuários |
| GET    | `/users/:id` | Busca usuário por ID    |
| POST   | `/users`     | Cria novo usuário       |
| PUT    | `/users/:id` | Atualiza usuário        |
| DELETE | `/users/:id` | Deleta usuário          |

**Exemplo de requisição POST /users:**

```json
{
  "name": "Luis Fernando",
  "email": "luis@email.com"
}
```

### 📂 Categories

| Método | Endpoint          | Descrição                 |
| ------ | ----------------- | ------------------------- |
| GET    | `/categories`     | Lista todas as categorias |
| POST   | `/categories`     | Cria nova categoria       |
| DELETE | `/categories/:id` | Deleta categoria          |

**Exemplo de requisição POST /categories:**

```json
{
  "name": "Alimentação"
}
```

### 💸 Expenses

| Método | Endpoint                   | Descrição               |
| ------ | -------------------------- | ----------------------- |
| GET    | `/expenses`                | Lista todas as despesas |
| POST   | `/users/:user_id/expenses` | Cria nova despesa       |
| DELETE | `/expenses/:id`            | Deleta despesa          |

**Exemplo de requisição POST /users/:user_id/expenses:**

```json
{
  "name": "Almoço",
  "value": 35.5,
  "date": "2026-01-30",
  "category_id": "uuid-da-categoria"
}
```

**Nota:** O campo `date` é opcional. Se não for informado, será usado a data atual.

## 🗂️ Query Parameters

### Ordenação

Você pode ordenar os resultados usando o parâmetro `orderBy`:

```
GET /users?orderBy=DESC
GET /users?orderBy=ASC (padrão)
```

## 🐳 Comandos Docker Úteis

```bash
# Ver containers rodando
docker ps

# Parar container
docker stop finance-db

# Iniciar container
docker start finance-db

# Ver logs
docker logs finance-db

# Remover container
docker rm finance-db

# Conectar no banco
docker exec -it finance-db psql -U luisfernando -d finance_flow
```

## 🧪 Testando a API

Você pode testar a API usando:

- [Insomnia](https://insomnia.rest/)
- [Postman](https://www.postman.com/)
- cURL

**Exemplo com cURL:**

```bash
# Criar usuário
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "João", "email": "joao@email.com"}'

# Listar usuários
curl http://localhost:3000/users
```

## ❌ Tratamento de Erros

A API retorna erros padronizados:

- **400 Bad Request** - Dados inválidos ou faltando
- **404 Not Found** - Recurso não encontrado
- **500 Internal Server Error** - Erro no servidor

**Exemplo de resposta de erro:**

```json
{
  "message": "Email already in use!"
}
```

## 🔐 Validações

- **UUID**: Todos os IDs são validados antes de consultar o banco
- **Email único**: Não permite emails duplicados
- **Campos obrigatórios**: name, email, value, category_id são validados
- **Foreign Keys**: Valida se usuário e categoria existem antes de criar despesa
