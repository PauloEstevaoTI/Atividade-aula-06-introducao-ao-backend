# 🎯 Atividade Prática: Roteamento REST com Express e TypeScript

## 📌 Objetivo

Configurar os endpoints para as rotas de **Produtos** e **Pedidos**, praticando a semântica REST e a captura de informações enviadas pelo cliente.

---

## 🛠️ 1. Roteamento de Produtos (`/products`)

Implemente os endpoints básicos para gerenciar o catálogo.  
O foco aqui é a **leitura de dados**.

### 📋 Listagem Geral (GET)

Crie a rota:

GET /products

Ela deve ser capaz de receber uma **Query String** chamada `category` para filtrar os resultados.

**Exemplo:**
GET /products?category=eletronicos

---

### 🔍 Consulta Específica (GET)

Crie a rota:

GET /products/:id

- Utilize **Params** para identificar qual produto o usuário deseja visualizar.

**Regra:**

- Se o ID for um número negativo, retorne:
  400 (Bad Request)

---

## 🛒 2. Fluxo de Pedidos (`/orders`)

Implemente os endpoints para simular a criação e atualização de uma compra.  
O foco aqui é o **recebimento de dados**.

### ➕ Criação de Pedido (POST)

Crie a rota:

POST /orders

O servidor deve ler o JSON enviado no **Body da requisição**, contendo:

- nome do cliente
- lista de IDs dos produtos

**Resposta:**

- Retorne status:
  201 (Created)
- Retorne o objeto recebido para confirmar a criação

---

### 🔄 Atualização de Status (PATCH)

Crie a rota:

PATCH /orders/:id

- Utilize **Params** para o ID do pedido
- Utilize o **Body** para receber o novo status

**Exemplo de body:**
{
"status": "pago"
}

---

### ❌ Cancelamento (DELETE)

Crie a rota:

DELETE /orders/:id

- Retorne apenas:
  204 (No Content)

---

## 🔥 Seção Desafio: Middlewares e Logs

### 📌 Logger Simples

Crie um middleware que exiba no terminal:

[DATA] MÉTODO /URL

---

### ⚠️ Validação de Body

No POST /orders:

- Se o corpo da requisição estiver vazio:
  - Retorne erro:
    400 (Bad Request)
- Não processe nenhuma lógica

---

### 🧩 Separar por Routers

Utilize:

express.Router()

Para manter o código organizado:

- Um arquivo para produtos
- Um arquivo para pedidos

---

## ✅ Critérios para a Entrega

### 🔹 Semântica REST

Utilizar os verbos corretos:

- GET → buscar
- POST → criar
- PATCH → editar
- DELETE → remover

---

### 🔹 Tipagem TypeScript

Definir os tipos básicos:

- Request
- Response
- NextFunction

---

### 🔹 Uso de Status Codes

Demonstrar o uso correto de:

res.status()

---

## 💡 Dica para a Aula

"Lembrem-se, no REST, o endpoint (a URL) diz o que estamos acessando, e o verbo (GET, POST, etc.) diz o que estamos fazendo com aquilo. Se você quer deletar, use DELETE; se quer apenas ler, use GET!"

---

"Diferente de frameworks como o Spring Boot, no Express você não declara a query string na definição da rota.

Errado:
router.get('/products?category') ❌

Certo:
router.get('/products') ✅

O Express é inteligente: ele foca apenas no caminho (path). Qualquer coisa que vier depois da ? na URL será automaticamente 'empurrada' para dentro do objeto req.query. Se o cliente enviar, está lá; se não enviar, o objeto vem vazio."
