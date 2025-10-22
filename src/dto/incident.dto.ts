import { IsString, IsEnum, IsNotEmpty, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ClientDto } from './client.dto';

export enum ServiceType {
  WATER = 'water',
  ELECTRICITY = 'electricity',
  TRANSPORT = 'transport',
  OTHER = 'other',
}

export enum IncidentStatus {
  OPEN = 'open',
  IN_PROGRESS = 'in_progress',
  RESOLVED = 'resolved',
  CLOSED = 'closed',
}

export enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
}

export class CreateIncidentDto {
  @ApiProperty({ 
    description: 'Name or title of the incident',
    example: 'Water leak on Main Street',
    minLength: 1,
    maxLength: 200
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ 
    description: 'Type of service affected by the incident', 
    enum: ServiceType,
    example: ServiceType.WATER,
    enumName: 'ServiceType'
  })
  @IsEnum(ServiceType)
  @IsNotEmpty()
  serviceType: ServiceType;

  @ApiProperty({ 
    description: 'Physical location where the incident occurred',
    example: 'Main Street #123, Downtown, City',
    minLength: 1,
    maxLength: 500
  })
  @IsString()
  @IsNotEmpty()
  location: string;

  @ApiProperty({ 
    description: 'Detailed description of the incident',
    example: 'Large water leak causing street flooding and affecting traffic',
    minLength: 1,
    maxLength: 1000
  })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ description: 'Client information', type: ClientDto })
  @ValidateNested()
  @Type(() => ClientDto)
  client: ClientDto;
}

export class UpdateIncidentDto {
  @ApiPropertyOptional({ description: 'Incident name' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({ 
    description: 'Service type', 
    enum: ServiceType 
  })
  @IsEnum(ServiceType)
  @IsOptional()
  serviceType?: ServiceType;

  @ApiPropertyOptional({ description: 'Incident location' })
  @IsString()
  @IsOptional()
  location?: string;

  @ApiPropertyOptional({ description: 'Incident description' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ 
    description: 'Incident status', 
    enum: IncidentStatus 
  })
  @IsEnum(IncidentStatus)
  @IsOptional()
  status?: IncidentStatus;

  @ApiPropertyOptional({ 
    description: 'Incident priority', 
    enum: Priority 
  })
  @IsEnum(Priority)
  @IsOptional()
  priority?: Priority;

  @ApiPropertyOptional({ description: 'Assigned user ID' })
  @IsString()
  @IsOptional()
  assignedTo?: string;
}

export class UpdateIncidentStatusDto {
  @ApiProperty({ 
    description: 'New incident status', 
    enum: IncidentStatus 
  })
  @IsEnum(IncidentStatus)
  @IsNotEmpty()
  status: IncidentStatus;

  @ApiPropertyOptional({ description: 'Status change comment' })
  @IsString()
  @IsOptional()
  comment?: string;
}