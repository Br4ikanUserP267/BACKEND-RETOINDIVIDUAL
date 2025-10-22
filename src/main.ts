import { ClassSerializerInterceptor } from '@nestjs/common';
import { NestFactory, Reflector } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import compression from 'compression';
import 'dotenv/config';
import helmet from 'helmet';
import { Logger } from 'nestjs-pino';

import { AppModule } from 'src/app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const loggerService = app.get(Logger);
  const port = process.env.PORT || 3000;

  app.useLogger(loggerService);
  
  // Enable CORS for all origins with full configuration
  app.enableCors({
    origin: '*', // Allow all origins
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'], // Allow all HTTP methods
    allowedHeaders: [
      'Origin',
      'X-Requested-With',
      'Content-Type',
      'Accept',
      'Authorization',
      'Cache-Control',
      'Pragma'
    ], // Allow common headers including Authorization for JWT
    credentials: true, // Allow cookies and credentials
    optionsSuccessStatus: 200, // Support legacy browsers
    preflightContinue: false // Handle preflight requests automatically
  });
  
  // Remove global prefix since controllers already have 'api' prefix
  // app.setGlobalPrefix('api');
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));
  app.use(compression());
  app.use(helmet());

  const swaggerTitle = 'Kodo-Takai Backend API';
  const swaggerDescription = 'Public Incidents System API Documentation';
  const swaggerVersion = '1.0.0';
  const config = new DocumentBuilder()
    .setTitle(swaggerTitle)
    .setDescription(swaggerDescription)
    .setVersion(swaggerVersion)
    .addBearerAuth()
    .addTag('auth', 'Authentication endpoints')
    .addTag('incidents', 'Incident management endpoints')
    .addTag('users', 'User management endpoints')
    .addTag('app', 'Application endpoints')
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, documentFactory);

  await app.listen(port);
  console.log(`🚀 Application is running on: http://localhost:${port}`);
  console.log(`📚 Swagger documentation: http://localhost:${port}/api-docs`);
}
bootstrap();