import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateIncidentDto, UpdateIncidentDto, UpdateIncidentStatusDto, ServiceType, IncidentStatus } from '../dto/incident.dto';
import { IncidentFilterDto } from '../dto/pagination.dto';
import { Incident } from '../database/entities/incident.entity';
import { Client } from '../database/entities/client.entity';

@Injectable()
export class IncidentsService {
  constructor(
    @InjectRepository(Incident)
    private readonly incidentRepository: Repository<Incident>,
    @InjectRepository(Client)
    private readonly clientRepository: Repository<Client>,
  ) {}

  async create(createIncidentDto: CreateIncidentDto, user: any): Promise<Incident> {
    // Verify client exists or create if needed
    let client = await this.clientRepository.findOne({
      where: { id: createIncidentDto.client.id },
    });

    if (!client) {
      client = this.clientRepository.create(createIncidentDto.client);
      client = await this.clientRepository.save(client);
    }

    const incident = this.incidentRepository.create({
      name: createIncidentDto.name,
      serviceType: createIncidentDto.serviceType,
      location: createIncidentDto.location,
      description: createIncidentDto.description,
      client,
      status: IncidentStatus.OPEN,
      createdAt: new Date(),
    });

    return this.incidentRepository.save(incident);
  }

  async findAll(filterDto: IncidentFilterDto, user: any) {
    const { page = 1, pageSize = 10, clientId, status, serviceType } = filterDto;
    const skip = (page - 1) * pageSize;

    const queryBuilder = this.incidentRepository
      .createQueryBuilder('incident')
      .leftJoinAndSelect('incident.client', 'client')
      .leftJoinAndSelect('incident.grade', 'grade');

    // Apply filters
    if (clientId) {
      queryBuilder.andWhere('incident.clientId = :clientId', { clientId });
    } else if (user.role === 'user') {
      // Regular users can only see their own incidents
      queryBuilder.andWhere('incident.clientId = :userId', { userId: user.id });
    }

    if (status) {
      queryBuilder.andWhere('incident.status = :status', { status });
    }

    if (serviceType) {
      queryBuilder.andWhere('incident.serviceType = :serviceType', { serviceType });
    }

    queryBuilder
      .orderBy('incident.createdAt', 'DESC')
      .skip(skip)
      .take(pageSize);

    const [items, total] = await queryBuilder.getManyAndCount();

    return {
      items,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    };
  }

  async findOne(id: string, user: any): Promise<Incident> {
    const incident = await this.incidentRepository.findOne({
      where: { id },
      relations: ['client', 'grade'],
    });

    if (!incident) {
      throw new NotFoundException('Incident not found');
    }

    // Check if user has permission to view this incident
    if (user.role === 'user' && incident.client.id !== user.id) {
      throw new ForbiddenException('You can only view your own incidents');
    }

    return incident;
  }

  async update(id: string, updateIncidentDto: UpdateIncidentDto, user: any): Promise<Incident> {
    const incident = await this.findOne(id, user);

    // Check permissions
    if (user.role === 'user' && incident.client.id !== user.id) {
      throw new ForbiddenException('You can only update your own incidents');
    }

    // Update incident
    Object.assign(incident, updateIncidentDto);
    incident.updatedAt = new Date();

    return this.incidentRepository.save(incident);
  }

  async updateStatus(id: string, updateStatusDto: UpdateIncidentStatusDto, user: any): Promise<Incident> {
    const incident = await this.findOne(id, user);

    incident.status = updateStatusDto.status;
    incident.updatedAt = new Date();

    // Add status change to history if comment provided
    if (updateStatusDto.comment) {
      // You can implement a history/comment system here
      // For now, we'll just update the description
    }

    return this.incidentRepository.save(incident);
  }

  async getStats(clientId?: string) {
    const queryBuilder = this.incidentRepository.createQueryBuilder('incident');

    if (clientId) {
      queryBuilder.where('incident.clientId = :clientId', { clientId });
    }

    const [total, open, inProgress, resolved] = await Promise.all([
      queryBuilder.getCount(),
      queryBuilder.clone().andWhere('incident.status = :status', { status: IncidentStatus.OPEN }).getCount(),
      queryBuilder.clone().andWhere('incident.status = :status', { status: IncidentStatus.IN_PROGRESS }).getCount(),
      queryBuilder.clone().andWhere('incident.status = :status', { status: IncidentStatus.RESOLVED }).getCount(),
    ]);

    // Get stats by service type
    const serviceTypeStats = await queryBuilder
      .select('incident.serviceType', 'serviceType')
      .addSelect('COUNT(*)', 'count')
      .groupBy('incident.serviceType')
      .getRawMany();

    const byServiceType = serviceTypeStats.reduce((acc, stat) => {
      acc[stat.serviceType] = parseInt(stat.count);
      return acc;
    }, {});

    return {
      total,
      open,
      in_progress: inProgress,
      resolved,
      closed: total - open - inProgress - resolved,
      byServiceType,
    };
  }

  async uploadAttachment(id: string, file: any, metadata: any, user: any) {
    const incident = await this.findOne(id, user);

    // Here you would implement file storage logic
    // For now, return a mock response
    const fileUrl = `/uploads/${incident.id}/${file.originalname}`;

    return {
      id: `${incident.id}-${Date.now()}`,
      url: fileUrl,
      filename: file.originalname,
      size: file.size,
      mimetype: file.mimetype,
      uploadedAt: new Date(),
      ...metadata,
    };
  }
}