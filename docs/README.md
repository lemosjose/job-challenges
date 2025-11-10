# 

## EN 

### Docker

First, configure an api key for gemini in backend/.env, follow the sample.env file for more configurations onpsql, afterwards, run: 

```bash
git clone https://github.com/lemosjose/job-challenges.git
```

Then

```
sudo docker compoe build
sudo docker compose up
```

And everything is acessible through localhost/ in your browser, simple as that 

### Manual 

Run, in backend: 

```bash
cd backend
pnpm prisma generate
#you're free to configure psql here, but you can use the one from backend/common and use the datbase_url i provided in sample.env
pnpm prisma migrate deploy
pnpm run build 
```

use 

```bash
pnpm exec prisma studio
```
To test the connection with the database

Then, for the frontend: 

```bash
pnpm run dev
```

And then, acess _localhost:573_. 

You are also free to configure nginx locally if you want


## PT-BR

### Docker
Primeiro, configure uma chave de API para o Gemini em backend/.env, siga o arquivo sample.env para mais configurações sobre o PostgreSQL. Depois, execute:
```bash
git clone https://github.com/lemosjose/job-challenges.git
```
Em seguida:
```
sudo docker compose build
sudo docker compose up
```
E tudo estará acessível através de localhost/ no seu navegador, simples assim.

### Manual
Execute, no backend:
```bash
cd backend
pnpm prisma generate
# você é livre para configurar o PostgreSQL aqui, mas pode usar o do backend/common e usar a database_url que forneci no sample.env
pnpm prisma migrate deploy
pnpm run build
```
Use:
```bash
pnpm exec prisma studio
```
Para testar a conexão com o banco de dados.

Então, para o frontend:
```bash
pnpm run dev
```
E então, acesse _localhost:5173_.
Você também é livre para configurar o nginx localmente, se desejar.

