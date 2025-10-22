import { IsOptional, IsString, IsNumber, IsEnum, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { ServiceType, IncidentStatus } from './incident.dto';

export class PaginationDto {
  @ApiPropertyOptional({ description: 'Page number', minimum: 1, default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ description: 'Page size', minimum: 1, maximum: 100, default: 10 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  @Max(100)
  pageSize?: number = 10;
}

export class IncidentFilterDto extends PaginationDto {
  @ApiPropertyOptional({ description: 'Client ID filter' })
  @IsOptional()
  @IsString()
  clientId?: string;

  @ApiPropertyOptional({ 
    description: 'Status filter', 
    enum: IncidentStatus 
  })
  @IsOptional()
  @IsEnum(IncidentStatus)
  status?: IncidentStatus;

  @ApiPropertyOptional({ 
    description: 'Service type filter', 
    enum: ServiceType 
  })
  @IsOptional()
  @IsEnum(ServiceType)
  serviceType?: ServiceType;
}