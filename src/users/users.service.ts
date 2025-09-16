import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepo: Repository<User>,
  ) {}

  async create(name: string, email: string, password: string): Promise<User> {
    try {
      const result: unknown = await bcrypt.hash(password, 10);
      if (typeof result !== 'string') {
        throw new Error('Password hashing failed');
      }
      const hash = result;
      const user = this.usersRepo.create({ name, email, password: hash });
      return await this.usersRepo.save(user);
    } catch (error: unknown) {
      let message = 'An unknown error occurred while creating the user.';

      if (error instanceof Error) {
        message = error.message; // safe member access
      }

      throw new Error(`Error creating user: ${message}`);
    }
  }

  async findByEmail(email: string): Promise<User | null> {
    return await this.usersRepo.findOne({ where: { email } });
  }
}
