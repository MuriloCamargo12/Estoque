## ▶️ Como rodar o projeto localmente

### 1. Instale o MySQL

Faça o download do MySQL:

https://www.mysql.com/downloads/

Após instalar, crie um banco de dados chamado:

```sql
CREATE DATABASE estoque;
```

---

### 2. Clone o repositório

```bash
git clone https://github.com/MuriloCamargo12/Estoque.git

cd Estoque
```

---

### 3. Frontend

```bash
cd frontend

npm install

npm run dev
```

Crie um arquivo `.env` na pasta **frontend**:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

---

### 4. Backend

```bash
cd backend

npm install

npx prisma migrate dev

npm run dev
```

Crie um arquivo `.env` na pasta **backend**:

```env
DATABASE_URL="mysql://root:SENHA@localhost:3306/estoque"

DATABASE_USER="root"
DATABASE_PASSWORD="SENHA"
DATABASE_NAME="estoque"
DATABASE_HOST="localhost"
DATABASE_PORT=3306

PORT=4000

ACCESS_TOKEN_SECRET=SUA_CHAVE_SECRETA
```

> **Obs.:** Gere uma chave aleatória para `ACCESS_TOKEN_SECRET`. Ela será utilizada para assinar e validar os tokens JWT.
