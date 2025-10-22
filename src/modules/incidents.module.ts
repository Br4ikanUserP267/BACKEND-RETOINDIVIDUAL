import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MulterModule } from '@nestjs/platform-express';
import { IncidentsController } from '../controllers/incidents.controller';
import { IncidentsService } from '../services/incidents.service';
import { Incident } from '../database/entities/incident.entity';
import { Client } from '../database/entities/client.entity';
import { AuthModule } from './auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Incident, Client]),
    MulterModule.register({
      dest: './uploads',
    }),
    AuthModule,
  ],
  controllers: [IncidentsController],
  providers: [IncidentsService],
  exports: [IncidentsService],
})
export class IncidentsModule {}