import { Module } from '@nestjs/common';
import { AppController } from 'src/app.controller';
import { AppService } from 'src/app.service';
import { dataSource } from 'src/database/data-source';
import { TypeOrmModule } from '@nestjs/typeorm';
import { databaseConfig } from 'src/configs/database.config';
import { ConfigModule } from '@nestjs/config';
import { LoggerModule } from 'nestjs-pino';
import { ThrottlerModule } from '@nestjs/throttler';
import { Incident } from './database/entities/incident.entity';
import { Grade } from './database/entities/grade.entity';
import { Client } from './database/entities/client.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ ignoreEnvFile: true, isGlobal: true, load: [databaseConfig] }),
    TypeOrmModule.forRoot(dataSource.options),
    LoggerModule.forRoot({
      pinoHttp: {
        transport: {
          target: 'pino-pretty',
          options: { colorize: true, singleLine: true, translateTime: 'HH:MM:ss', ignore: '', messageFormat: '{msg}' },
        },
      },
    }),
    ThrottlerModule.forRoot([
      { name: 'short', ttl: 1000, limit: 3 },
      { name: 'medium', ttl: 10000, limit: 20 },
      { name: 'long', ttl: 60000, limit: 100 },
    ]),
    TypeOrmModule.forFeature([Client, Grade, Incident]),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
