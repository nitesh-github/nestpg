import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import 'dotenv/config';
import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { useContainer } from 'class-validator';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.enableCors({
    origin: 'http://localhost:3000', // Allow frontend URL
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true, // Allow cookies and authentication headers
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // removes extra properties from requests
      forbidNonWhitelisted: true,
      transform: true, // automatically transform payloads to DTO instances
      exceptionFactory: (errors) => {
        const firstError = errors[0];
        const firstMessage = firstError?.constraints
          ? Object.values(firstError.constraints)[0] // ✅ safe access
          : 'Validation error';

        return new BadRequestException({
          message: firstMessage,
          error: 'Bad Request',
          statusCode: 400,
        });
      },
    }),
  );
  useContainer(app.select(AppModule), { fallbackOnErrors: true });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap().catch((err) => {
  console.error(err);
  process.exit(1);
});
