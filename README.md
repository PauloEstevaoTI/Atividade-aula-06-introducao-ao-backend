# 🚀 Atividade Prática: Estruturação, Controladores e Validação com Zod 🎯

## 🎯 Objetivo

Aplicar a separação de responsabilidades criando rotas, controladores e esquemas de validação (com a biblioteca Zod) para as entidades de Categorias e Produtos, garantindo que nossa API seja robusta, organizada e não processe dados "sujos".

---

## 🛠️ 1. Consolidando Categorias (`/category`)

Com base na estrutura de código vista em aula, complete e teste o fluxo de categorias:

### Paginação Segura (`GET`)

Na rota `GET /category`, utilize o `categoryQueryPaginationSchema`. O controller deve ler a Query String (`req.query`), validar com o Zod e garantir que os valores de `page` e `size` sejam números válidos.

### Validação de ID (`GET`, `PUT`, `DELETE`)

Nas rotas que recebem um `/:id`, certifique-se de que o `categoryParamsSchema` seja utilizado para validar se o ID passado nos parâmetros da URL (`req.params`) é um UUID autêntico antes de prosseguir com qualquer lógica. Retorne **400 (Bad Request)** em caso de falha.

### Criação Estrita (`POST`)

A rota `POST /category` utiliza o `createCategorySchema`. Tente enviar no Body um JSON com o campo `name` contendo apenas 2 letras. O sistema deve barrar a requisição e retornar exatamente o erro mapeado no Zod.

---

## 📦 2. Fluxo de Produtos (`/products`)

Agora é com você! Construa do zero a estrutura completa (Router, Controller e Schema) para o gerenciamento de produtos:

### Schema de Validação (Zod)

Crie um arquivo `product.schema.ts`. O esquema de criação de produto deve exigir:

- `name` (string, mínimo de 3 caracteres)
- `price` (number, deve ser positivo)
- `categoryId` (string, deve ser um UUID válido)

### Criação de Produto (`POST`)

Implemente a rota `POST /products`. O controller deve extrair o `req.body`, passar pelo schema do Zod com `.safeParse()` e retornar **201 (Created)** em caso de sucesso.

### Listagem e Filtros (`GET`)

Implemente a rota `GET /products`. Permita que o usuário filtre os produtos por categoria usando a Query String `?category=id_da_categoria`. O controller deve extrair essa query e utilizá-la na resposta.

### Deleção Segura (`DELETE`)

Implemente a rota `DELETE /products/:id`. Use um schema de parâmetros (semelhante ao de categorias) para validar o ID na URL. Retorne o status **204 (No Content)** após a "exclusão".

---

## 🔥 Seção Desafio: Middleware de Validação

**Reaproveitamento de Código:** Você notou que em todo método do Controller fazemos `schema.safeParse(...)` e checamos o `result.success`? Crie um Middleware (ex: `validateData.ts`) que receba um schema do Zod como argumento. Ele deve interceptar a requisição, validar os dados e, se houver erro, devolver o status **400** antes mesmo da requisição chegar no Controller! O código dos Controllers ficará incrivelmente limpo.

---

## ✅ Critérios para a Entrega

| Critério | Descrição |
|---|---|
| **Organização** | O código deve estar rigidamente separado em camadas lógicas: rotas (routers), controladores (controllers) e validações (schemas). |
| **Validação Total** | Nenhuma requisição (POST ou PUT) deve conseguir passar dados inválidos para as respostas. O Zod deve atuar como o porteiro da API. |
| **Semântica REST e Status Codes** | Utilizar os verbos corretos (GET, POST, PUT, DELETE) e demonstrar o domínio dos retornos HTTP usando `res.status()` corretamente (200, 201, 204 para sucessos; 400 para erros de validação). |

---

## 💡 Dica para a Aula

> *"Controllers limpos são o coração de uma boa arquitetura de software! Reparem que o nosso arquivo de rotas (category.router.ts) não tem nenhuma regra de validação de dados, ele apenas funciona como uma placa de trânsito apontando o caminho.*
>
> *Quem atende a requisição é o Controller. E com o Zod, o nosso Controller não precisa gastar 10 linhas de `if/else` para checar se uma string está vazia ou se um número é negativo: o método `.safeParse()` faz todo esse 'trabalho sujo' pra gente de uma vez só!"*
