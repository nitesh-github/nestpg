import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost', // pgAdmin/Postgres host
      port: 5432,
      username: 'nestdbuser',
      password: 'nestuser',
      database: 'nestdb',
      autoLoadEntities: true,
      synchronize: true, // disable in production
    }),
    UsersModule,
    AuthModule,
  ],
})
export class AppModule {}
