import { pool } from "./connection.js";

export async function runSchema(): Promise<void> {
  const client = await pool.connect();
  try {
    // Inicia uma transação
    await client.query(`BEGIN`);

    await client.query(`
      CREATE EXTENSION IF NOT EXISTS "pgcrypto";
    `);
    // Operação
    await client.query(`
      CREATE TABLE IF NOT EXISTS categories (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name VARCHAR(100) NOT NULL UNIQUE
        )   
    `);

    await client.query(`
        CREATE TABLE IF NOT EXISTS clients (
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            name VARCHAR(150) NOT NULL,
            email VARCHAR(150) NOT NULL UNIQUE
        )
    `);

    await client.query(`
        CREATE TABLE IF NOT EXISTS addresses (
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            client_id UUID NOT NULL REFERENCES clients(id),
            street VARCHAR(200) NOT NULL,
            number VARCHAR(200) NOT NULL,
            city VARCHAR(200) NOT NULL
        )
    `);

    await client.query(`
        CREATE TABLE IF NOT EXISTS products(
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            name VARCHAR(150) NOT NULL,
            price NUMERIC(10,2) NOT NULL,
            stock INT NOT NULL DEFAULT 0,
            category_id UUID NOT NULL REFERENCES categories(id)
        )
    `);

    await client.query(`
        CREATE TABLE IF NOT EXISTS orders(
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            client_id UUID NOT NULL REFERENCES clients(id),
            address_id UUID NOT NULL REFERENCES addresses(id),
            status VARCHAR(50) NOT NULL DEFAULT 'pending',
            total NUMERIC(10,2) NOT NULL,
            created_at TIMESTAMP NOT NULL DEFAULT NOW()
        )
    `);

    await client.query(`
        CREATE TABLE IF NOT EXISTS orders_items(
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            order_id UUID NOT NULL REFERENCES orders(id),
            product_id UUID NOT NULL REFERENCES products(id),
            quantity INT NOT NULL,
            unit_price NUMERIC(10,2) NOT NULL
        )
    `);

    await client.query(`
  CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'user',
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
  )
`);

    await client.query(`
  CREATE TABLE IF NOT EXISTS refresh_tokens (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id),
    token TEXT NOT NULL UNIQUE,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
  )
`);

    // Operação bem sucedida
    await client.query("COMMIT");
    console.log("Schema criado com sucesso");
  } catch (error) {
    await client.query(`ROLLBACK`);
    console.log("Erro ao criar o schema:", error);
    throw error;
  } finally {
    client.release();
  }
}

runSchema().catch((err) => {
  console.log("Erro ao executar o runSchema", err);
  process.exit(1);
});
