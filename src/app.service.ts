import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Client } from './database/entities/client.entity';
import { Repository } from 'typeorm';
import { Grade } from './database/entities/grade.entity';
import { Incident } from './database/entities/incident.entity';

@Injectable()
export class AppService {

  constructor(
    @InjectRepository(Client) private readonly clientRepository: Repository<Client>,
    @InjectRepository(Grade) private readonly gradeRepository: Repository<Grade>,
    @InjectRepository(Incident) private readonly incidentRepository: Repository<Incident>,
  ) { }

  async get() {
    const clients = await this.clientRepository.find()
    const grades = await this.gradeRepository.find()
    const incidents = await this.incidentRepository.find()

    return { clients, grades, incidents };
  }

  async post(data: any) {
    const client = this.clientRepository.create(data.client);
    const grade = this.gradeRepository.create(data.grade);
    const incident = this.incidentRepository.create({ ...data.incident, client, grade });

    await this.clientRepository.save(client);
    await this.gradeRepository.save(grade);
    await this.incidentRepository.save(incident);

    return { client, grade, incident };
  }
}
