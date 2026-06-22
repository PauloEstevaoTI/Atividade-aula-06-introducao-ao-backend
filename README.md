# Atividade Prática: CRUD de Products e Categories com Repository, Service e Controller

Nas últimas aulas construímos juntos a base da nossa API de e-commerce. Aprendemos a separar responsabilidades em camadas, criar entities ricas, DTOs, middlewares e autenticação com JWT. Agora é a sua vez de aplicar tudo isso de forma independente.

Você deve construir o CRUD completo de Products e Categories seguindo a arquitetura que desenvolvemos em aula. Toda a lógica deve estar distribuída corretamente entre as camadas de Repository, Service e Controller.

Implemente o repositório de Categories com os métodos createCategory, getAllCategories com paginação, getCategoryById, updateCategory e deleteCategory. Todos os métodos devem retornar a entity correta ou null quando o registro não for encontrado. O getAllCategories deve aceitar page e size como parâmetros e aplicar LIMIT e OFFSET na query.

Implemente o repositório de Products com os métodos createProduct, getAllProducts com paginação, getProductById, updateProduct e deleteProduct. O createProduct deve receber uma entity Product já construída e persistir seus dados no banco. Os métodos de busca devem retornar os dados do produto incluindo o categoryId para referência da categoria.

Implemente o CategoryService com os métodos getAll, getById, create, update e delete. O método create deve utilizar o Category.create da entity para garantir as regras de negócio antes de chamar o repository. O método update deve buscar a category existente, chamar o rename da entity com o novo nome e passar a entity atualizada para o repository. O método delete deve verificar se a categoria existe antes de deletar e lançar um erro caso não encontre.

Implemente o ProductService com os métodos getAll, getById, create, update e delete. O método create deve verificar se a categoria informada existe antes de criar o produto, utilizando o CategoryRepository para essa validação. O método update deve verificar se o produto existe e, caso o categoryId seja alterado, verificar também se a nova categoria existe.

Implemente o CategoryController e o ProductController recebendo apenas o Service como dependência via construtor. Cada método do controller deve validar os dados de entrada utilizando os schemas do Zod antes de chamar o service. Os parâmetros de rota devem ser validados com um schema de params. Os parâmetros de paginação devem ser validados com um schema de query. O corpo da requisição deve ser validado com um schema de criação ou atualização. Nenhum controller deve conter lógica de negócio — apenas validação de formato e tradução entre HTTP e service.

Configure as rotas de categories e products separando claramente as rotas públicas das rotas protegidas. As rotas GET devem ser públicas e acessíveis sem autenticação. As rotas POST, PUT e DELETE devem exigir autenticação via authMiddleware e autorização com a role admin via authorize. O loggerMiddleware deve ser aplicado globalmente.

Crie os DTOs de entrada e saída para Categories e Products utilizando o padrão de classes com método estático create, conforme visto em aula. O ProductResponseDto deve incluir os campos id, name, price, stock e categoryId. O ProductListDto deve encapsular o array de produtos junto com page e size.

A lógica de negócio não deve aparecer em nenhum controller. Nenhum repository deve tomar decisão de negócio. As entities devem ser construídas exclusivamente via Category.create ou Product.create nos services. O rename da entity Category deve ser utilizado no fluxo de atualização. Rotas de escrita devem retornar 401 sem token e 403 com token de role incorreta. O servidor não deve quebrar em nenhum cenário de erro previsível — o errorMiddleware deve capturar e responder adequadamente.
