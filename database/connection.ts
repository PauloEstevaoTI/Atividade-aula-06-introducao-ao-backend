import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

export const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT),
});

pool.on("connect", () => {
  console.log("Conexão com o banco de dados estabelecida");
});

pool.on("error", (err) => {
  console.error("Erro na conexão com o banco de dados:", err);
});
