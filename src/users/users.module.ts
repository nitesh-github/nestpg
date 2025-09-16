import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { IsEmailAlreadyExist } from './validators/is-email-unique.validator';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [UsersService, IsEmailAlreadyExist],
  controllers: [UsersController],
  exports: [UsersService, IsEmailAlreadyExist],
})
export class UsersModule {}
