import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // تفعيل التحقق العام
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
    }),
  );

  // تفعيل CORS
  app.enableCors({
    origin: 'http://localhost:5173',
    credentials: true,
  });

  // إعداد Swagger
  const config = new DocumentBuilder()
    .setTitle('My API') // اسم الوثائق
    .setDescription('API documentation for my NestJS project') // وصف
    .setVersion('1.0') // الإصدار
    .addBearerAuth() // إضافة دعم Bearer token
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);

  await app.listen(5000);
}
bootstrap();
