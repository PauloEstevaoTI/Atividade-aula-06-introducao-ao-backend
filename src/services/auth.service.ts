import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../entity/user.entity.js";
import type { UserRepository } from "../repositories/interfaces/user.repository.js";
import type {
  LoginDto,
  RegisterDto,
  UserResponseDto,
} from "../dto/auth.dto.js";

export class AuthService {
  constructor(private userRepository: UserRepository) {}

  async register(dto: RegisterDto): Promise<UserResponseDto> {
    const existing = await this.userRepository.findByEmail(dto.email);
    if (existing) throw new Error("Email alredy in use");

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    console.log(hashedPassword, "hashedPassword");
    const user = User.create(dto.name, dto.email, hashedPassword);

    const userCreated = await this.userRepository.create(user);

    return {
      id: userCreated.id,
      name: userCreated.name,
      email: userCreated.email,
      role: userCreated.role,
    };
  }

  async login(dto: LoginDto) {
    const user = await this.userRepository.findByEmail(dto.email);
    if (!user) throw new Error("Invalid credentials");

    const passwordWatch = await bcrypt.compare(dto.password, user.password);
    if (!passwordWatch) throw new Error("Invalid credentials");

    const accessToken = this.generateAccessToken({
      id: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    });

    const refreshToken = this.generateRefreshToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    await this.userRepository.saveRefreshToken(user.id, refreshToken);

    return { accessToken, refreshToken };
  }

  async refresh(refreshToken: string) {
    const stored = await this.userRepository.findRefreshToken(refreshToken);
    if (!stored || stored.expiresAt < new Date()) {
      throw new Error("Invalid or expired refresh token");
    }

    const user = await this.userRepository.findById(stored.userId);
    if (!user) throw new Error("User not found");

    const accessToken = this.generateAccessToken({
      id: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    });

    const newRefreshToken = this.generateRefreshToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    await this.userRepository.deleteRefreshToken(refreshToken);
    await this.userRepository.saveRefreshToken(user.id, newRefreshToken);

    return { accessToken, refreshToken: newRefreshToken };
  }

  private generateAccessToken(payload: { id: string; email: string; role: string; name: string }): string {
    return jwt.sign(payload, this.getJwtSecret(), { expiresIn: "15m" });
  }

  private generateRefreshToken(payload: { id: string; email: string; role: string }): string {
    return jwt.sign(payload, this.getJwtRefreshSecret(), { expiresIn: "7d" });
  }

  private getJwtSecret(): string {
    const secret = process.env.JWT_SECRET;
    if (!secret) throw new Error("JWT secret not configured");
    return secret;
  }

  private getJwtRefreshSecret(): string {
    const secret = process.env.JWT_REFRESH_SECRET;
    if (!secret) throw new Error("JWT refresh secret not configured");
    return secret;
  }
}
