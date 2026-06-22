import { User } from "../../entity/user.entity.js";
import type { UserRepository } from "../interfaces/user.repository.js";

export class UserPgRepository implements UserRepository {
  constructor(private db: any) {}

  async create(user: User): Promise<User> {
    const query = `
            INSERT INTO users (id, name, email, password, role)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *
        `;

    const result = await this.db.query(query, [
      user.id,
      user.name,
      user.email,
      user.password,
      user.role,
    ]);

    if (result.rows.length === 0) throw new Error("User not created");

    const row = result.rows[0];
    return User.restore(row.id, row.name, row.email, row.password, row.role);
  }

  async findByEmail(email: string): Promise<User | null> {
    const query = `SELECT id, name, email, password, role FROM users WHERE email = $1`;
    const result = await this.db.query(query, [email]);
    if (result.rows.length === 0) return null;

    const row = result.rows[0];
    return User.restore(row.id, row.name, row.email, row.password, row.role);
  }
  async findById(id: string): Promise<User | null> {
    const query = `SELECT id, name, email, password, role FROM users WHERE id = $1`;
    const result = await this.db.query(query, [id]);
    if (result.rows.length === 0) return null;

    const row = result.rows[0];
    return User.restore(row.id, row.name, row.email, row.password, row.role);
  }
  async saveRefreshToken(userId: string, token: string): Promise<void> {
    const query = `
      INSERT INTO refresh_tokens (user_id, token, expires_at)
      VALUES ($1, $2, NOW() + INTERVAL '7 days')
    `;
    await this.db.query(query, [userId, token]);
  }

  async findRefreshToken(
    token: string,
  ): Promise<{ userId: string; expiresAt: Date } | null> {
    const query = `SELECT user_id, expires_at FROM refresh_tokens WHERE token = $1`;
    const result = await this.db.query(query, [token]);
    if (result.rows.length === 0) return null;
    return { userId: result.rows[0].user_id, expiresAt: result.rows[0].expires_at };
  }

  async deleteRefreshToken(token: string): Promise<void> {
    const query = `DELETE FROM refresh_tokens WHERE token = $1`;
    await this.db.query(query, [token]);
  }
}
