import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import path from 'path';
import * as express from 'express';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Security & CORS
  app.enableCors({
    origin: [
      'http://localhost:5173',
      'http://127.0.0.1:5173',
    ],// your React app URL
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,                // if you send cookies / auth headers
  });
  
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Swagger for internal testing
  const config = new DocumentBuilder()
    .setTitle('Jupiter Sentinel API')
    .setDescription('Volatility Adaptive Guardian powered by Jupiter APIs')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  await app.init();
  await app.listen(process.env.PORT ?? 5000);
}
bootstrap();
