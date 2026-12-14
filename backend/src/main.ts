import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';
import cookieParser from 'cookie-parser';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true
    })
  );

  // Cookie parser
  app.use(cookieParser());

  // CORS configuration
  app.enableCors({
    origin: [
      'http://localhost:3000',
      'http://localhost:5173'
    ],
    credentials: true
  });

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('Steam Hub API')
    .setDescription('API documentation for Steam Hub')
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: "User authorization token"
      },
      'jwt'
    )
    // .addCookieAuth('refreshToken', {
    //     type: 'apiKey',
    //     in: 'cookie',
    // }, 'refreshCookie')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  app.use(
    '/api/docs',
    apiReference({
      content: document,
      theme: 'purple',

      customFetch: (input, init) => {
        return fetch(input, {
          ...init,
          credentials: 'include'
        })
      }
    }),
  );

  await app.listen(3000, '0.0.0.0');
}

bootstrap();