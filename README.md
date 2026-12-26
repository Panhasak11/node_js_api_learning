## Running a Cloned Project

```bash
git clone <repository-url>
cd node_js_api_learning
npm install
```

Create a `.env` file next to `package.json`:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/node_db?schema=public"
PORT=3000
```

Make sure PostgreSQL is running, then:

```bash
npx prisma migrate dev
npx prisma generate
npm start
```

> `migrate dev` is for local development. If it asks to reset the database, answer **no** unless you are willing to lose the data.

The sections below show how to set up the project from scratch.

## Node.js Setup

### 1. Check Node is installed

```bash
node -v
npm -v
```

Prisma 7 requires Node 20.19 or newer.

### 2. Initialize the project

```bash
npm init -y
```

This creates a `package.json` file.

### 3. Create an entry file

```bash
mkdir src
touch src/app.js
```

On Windows PowerShell, use `New-Item src/app.js` instead of `touch`.

Add a start script in `package.json`:

```json
"scripts": {
  "start": "node src/app.js"
}
```

### 4. Ignore private and generated files

Create `.gitignore`:

```
node_modules/
.env
src/generated/
```

## Express Setup

### 1. Install

```bash
npm install express dotenv
```

### 2. Create a basic server

In `src/app.js`:

```javascript
require('dotenv').config(); // must be first

const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('API is running');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

### 3. Run it

```bash
npm start
```

## Prisma Setup

### 1. Install

```bash
npm install prisma@7 --save-dev
npm install @prisma/client@7 @prisma/adapter-pg@7 pg
```

### 2. Initialize

```bash
npx prisma init
```

Creates `prisma/schema.prisma`, `prisma.config.ts` and a `.env` file.

### 3. Configure the connection

In Prisma 7, the connection URL goes in `prisma.config.ts`, not in the schema:

```typescript
import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: env("DATABASE_URL"),
  },
});
```

Set the connection string in `.env`:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
```

### 4. Define the schema

In `prisma/schema.prisma`:

```prisma
generator client {
  provider = "prisma-client-js"
  output   = "../src/generated/prisma"
}

datasource db {
  provider = "postgresql"
}

model Product {
  id        Int      @id @default(autoincrement())
  name      String
  price     Float
  createdAt DateTime @default(now())
}
```

### 5. Migrate and generate the client

```bash
npx prisma migrate dev --name init
npx prisma generate
```

### If the tables already exist

Use these steps **instead of step 5** when the database already has tables and the project has no `prisma/migrations` folder. Keep the `generator` and `datasource` blocks from step 4, but don't write the models by hand.

1. Back up the database and `prisma/schema.prisma`.

2. Read the existing tables into the schema (this changes the schema file, not the database):

```bash
npx prisma db pull
```

3. Create a baseline migration that describes the existing tables:

```bash
mkdir -p prisma/migrations/0_init
npx prisma migrate diff --from-empty --to-schema prisma/schema.prisma --script --output prisma/migrations/0_init/migration.sql
```

On Windows PowerShell, use `mkdir prisma/migrations/0_init` (without `-p`).

4. Mark it as already applied, so Prisma doesn't try to create the tables again:

```bash
npx prisma migrate resolve --applied 0_init
```

5. Generate the client:

```bash
npx prisma generate
```

Check the model names in the schema, because they follow your table names. For example, a `products` table is used as `prisma.products`, not `prisma.product`.

If the project **already has** `prisma/migrations` and the tables match it, don't create a baseline. Check with `npx prisma migrate status`.

### 6. Create the Prisma client

In `src/prisma.js`:

```javascript
const { PrismaPg } = require('@prisma/adapter-pg');
const { PrismaClient } = require('./generated/prisma');

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

module.exports = prisma;
```

### 7. Use it in a route

In `src/app.js`, add this above `app.listen`:

```javascript
const prisma = require('./prisma');

app.get('/products', async (req, res) => {
  const products = await prisma.product.findMany();
  res.json(products);
});
```