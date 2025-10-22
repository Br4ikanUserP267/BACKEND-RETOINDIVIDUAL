import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
  UploadedFile,
  UseInterceptors,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { 
  ApiTags, 
  ApiOperation, 
  ApiResponse, 
  ApiBearerAuth, 
  ApiConsumes,
  ApiParam,
  ApiQuery,
  ApiBody
} from '@nestjs/swagger';
import { CreateIncidentDto, UpdateIncidentDto, UpdateIncidentStatusDto } from '../dto/incident.dto';
import { IncidentFilterDto } from '../dto/pagination.dto';
import { IncidentsService } from '../services/incidents.service';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';

@ApiTags('incidents')
@Controller('api/incidents')
export class IncidentsController {
  constructor(private readonly incidentsService: IncidentsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ 
    summary: 'Create a new incident',
    description: 'Creates a new incident in the system. Requires authentication.'
  })
  @ApiBody({
    type: CreateIncidentDto,
    description: 'Incident data',
    examples: {
      example1: {
        summary: 'Water service incident',
        value: {
          name: 'Water leak on Main Street',
          serviceType: 'water',
          location: 'Main Street #123, Downtown',
          description: 'Large water leak causing street flooding',
          client: {
            id: 'client-uuid-123',
            name: 'John Doe',
            email: 'john.doe@example.com'
          }
        }
      }
    }
  })
  @ApiResponse({ 
    status: 201, 
    description: 'Incident created successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', example: 'incident-uuid-123' },
        name: { type: 'string', example: 'Water leak on Main Street' },
        serviceType: { type: 'string', example: 'water' },
        location: { type: 'string', example: 'Main Street #123, Downtown' },
        description: { type: 'string', example: 'Large water leak causing street flooding' },
        status: { type: 'string', example: 'open' },
        priority: { type: 'string', example: 'medium' },
        client: {
          type: 'object',
          properties: {
            id: { type: 'string', example: 'client-uuid-123' },
            name: { type: 'string', example: 'John Doe' },
            email: { type: 'string', example: 'john.doe@example.com' }
          }
        },
        createdAt: { type: 'string', example: '2025-10-21T00:00:00.000Z' },
        updatedAt: { type: 'string', example: '2025-10-21T00:00:00.000Z' }
      }
    }
  })
  @ApiResponse({ 
    status: 400, 
    description: 'Bad request - validation error',
    schema: {
      type: 'object',
      properties: {
        statusCode: { type: 'number', example: 400 },
        message: { type: 'array', items: { type: 'string' }, example: ['name should not be empty'] },
        error: { type: 'string', example: 'Bad Request' }
      }
    }
  })
  @ApiResponse({ 
    status: 401, 
    description: 'Unauthorized - missing or invalid token',
    schema: {
      type: 'object',
      properties: {
        statusCode: { type: 'number', example: 401 },
        message: { type: 'string', example: 'Unauthorized' }
      }
    }
  })
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() createIncidentDto: CreateIncidentDto,
    @Request() req: any,
  ) {
    return this.incidentsService.create(createIncidentDto, req.user);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ 
    summary: 'Get incidents with filters and pagination',
    description: 'Retrieves a paginated list of incidents with optional filters. Users can only see their own incidents unless they have admin role.'
  })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number (starts from 1)', example: 1 })
  @ApiQuery({ name: 'pageSize', required: false, type: Number, description: 'Number of items per page (max 100)', example: 10 })
  @ApiQuery({ name: 'clientId', required: false, type: String, description: 'Filter by client ID' })
  @ApiQuery({ name: 'status', required: false, enum: ['open', 'in_progress', 'resolved', 'closed'], description: 'Filter by incident status' })
  @ApiQuery({ name: 'serviceType', required: false, enum: ['water', 'electricity', 'transport', 'other'], description: 'Filter by service type' })
  @ApiResponse({ 
    status: 200, 
    description: 'Incidents retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        items: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'string', example: 'incident-uuid-123' },
              name: { type: 'string', example: 'Water leak on Main Street' },
              serviceType: { type: 'string', example: 'water' },
              location: { type: 'string', example: 'Main Street #123, Downtown' },
              description: { type: 'string', example: 'Large water leak causing street flooding' },
              status: { type: 'string', example: 'open' },
              priority: { type: 'string', example: 'medium' },
              client: {
                type: 'object',
                properties: {
                  id: { type: 'string', example: 'client-uuid-123' },
                  name: { type: 'string', example: 'John Doe' },
                  email: { type: 'string', example: 'john.doe@example.com' }
                }
              },
              createdAt: { type: 'string', example: '2025-10-21T00:00:00.000Z' },
              updatedAt: { type: 'string', example: '2025-10-21T00:00:00.000Z' }
            }
          }
        },
        total: { type: 'number', example: 25 },
        page: { type: 'number', example: 1 },
        pageSize: { type: 'number', example: 10 },
        totalPages: { type: 'number', example: 3 }
      }
    }
  })
  @ApiResponse({ 
    status: 401, 
    description: 'Unauthorized - missing or invalid token' 
  })
  async findAll(
    @Query() filterDto: IncidentFilterDto,
    @Request() req: any,
  ) {
    return this.incidentsService.findAll(filterDto, req.user);
  }

  @Get('stats')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ 
    summary: 'Get incident statistics',
    description: 'Retrieves statistical information about incidents, including counts by status and service type.'
  })
  @ApiQuery({ name: 'clientId', required: false, type: String, description: 'Filter statistics by client ID (admin only)' })
  @ApiResponse({ 
    status: 200, 
    description: 'Statistics retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        total: { type: 'number', example: 50 },
        open: { type: 'number', example: 15 },
        in_progress: { type: 'number', example: 10 },
        resolved: { type: 'number', example: 20 },
        closed: { type: 'number', example: 5 },
        byServiceType: {
          type: 'object',
          properties: {
            water: { type: 'number', example: 20 },
            electricity: { type: 'number', example: 15 },
            transport: { type: 'number', example: 10 },
            other: { type: 'number', example: 5 }
          }
        }
      }
    }
  })
  @ApiResponse({ 
    status: 401, 
    description: 'Unauthorized - missing or invalid token' 
  })
  async getStats(
    @Query('clientId') clientId?: string,
    @Request() req?: any,
  ) {
    return this.incidentsService.getStats(clientId || req.user?.id);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ 
    summary: 'Get incident by ID',
    description: 'Retrieves detailed information about a specific incident. Users can only access their own incidents.'
  })
  @ApiParam({ name: 'id', type: String, description: 'Incident UUID', example: 'incident-uuid-123' })
  @ApiResponse({ 
    status: 200, 
    description: 'Incident found',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', example: 'incident-uuid-123' },
        name: { type: 'string', example: 'Water leak on Main Street' },
        serviceType: { type: 'string', example: 'water' },
        location: { type: 'string', example: 'Main Street #123, Downtown' },
        description: { type: 'string', example: 'Large water leak causing street flooding' },
        status: { type: 'string', example: 'open' },
        priority: { type: 'string', example: 'medium' },
        assignedTo: { type: 'string', example: 'admin-user-uuid', nullable: true },
        client: {
          type: 'object',
          properties: {
            id: { type: 'string', example: 'client-uuid-123' },
            name: { type: 'string', example: 'John Doe' },
            email: { type: 'string', example: 'john.doe@example.com' }
          }
        },
        grade: {
          type: 'object',
          nullable: true,
          properties: {
            id: { type: 'string', example: 'grade-uuid-123' },
            score: { type: 'number', example: 4.5 },
            comment: { type: 'string', example: 'Very satisfied with the service' }
          }
        },
        createdAt: { type: 'string', example: '2025-10-21T00:00:00.000Z' },
        updatedAt: { type: 'string', example: '2025-10-21T00:00:00.000Z' }
      }
    }
  })
  @ApiResponse({ 
    status: 404, 
    description: 'Incident not found',
    schema: {
      type: 'object',
      properties: {
        statusCode: { type: 'number', example: 404 },
        message: { type: 'string', example: 'Incident not found' },
        error: { type: 'string', example: 'Not Found' }
      }
    }
  })
  @ApiResponse({ 
    status: 403, 
    description: 'Forbidden - user can only view their own incidents' 
  })
  async findOne(
    @Param('id') id: string,
    @Request() req: any,
  ) {
    return this.incidentsService.findOne(id, req.user);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ 
    summary: 'Update incident',
    description: 'Updates an existing incident. Users can only update their own incidents. Admins can update any incident.'
  })
  @ApiParam({ name: 'id', type: String, description: 'Incident UUID', example: 'incident-uuid-123' })
  @ApiBody({
    type: UpdateIncidentDto,
    description: 'Updated incident data',
    examples: {
      example1: {
        summary: 'Update incident details',
        value: {
          name: 'Updated: Water leak on Main Street',
          location: 'Main Street #123, Downtown (near park)',
          description: 'Large water leak causing street flooding - emergency repair needed',
          status: 'in_progress',
          priority: 'high'
        }
      }
    }
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Incident updated successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', example: 'incident-uuid-123' },
        name: { type: 'string', example: 'Updated: Water leak on Main Street' },
        serviceType: { type: 'string', example: 'water' },
        location: { type: 'string', example: 'Main Street #123, Downtown (near park)' },
        description: { type: 'string', example: 'Large water leak causing street flooding - emergency repair needed' },
        status: { type: 'string', example: 'in_progress' },
        priority: { type: 'string', example: 'high' },
        updatedAt: { type: 'string', example: '2025-10-21T01:00:00.000Z' }
      }
    }
  })
  @ApiResponse({ 
    status: 404, 
    description: 'Incident not found' 
  })
  @ApiResponse({ 
    status: 403, 
    description: 'Forbidden - user can only update their own incidents' 
  })
  async update(
    @Param('id') id: string,
    @Body() updateIncidentDto: UpdateIncidentDto,
    @Request() req: any,
  ) {
    return this.incidentsService.update(id, updateIncidentDto, req.user);
  }

  @Patch(':id/status')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ 
    summary: 'Update incident status',
    description: 'Updates the status of an existing incident. Can include a comment explaining the status change.'
  })
  @ApiParam({ name: 'id', type: String, description: 'Incident UUID', example: 'incident-uuid-123' })
  @ApiBody({
    type: UpdateIncidentStatusDto,
    description: 'Status update data',
    examples: {
      example1: {
        summary: 'Mark as resolved',
        value: {
          status: 'resolved',
          comment: 'Water leak has been repaired and street cleaned'
        }
      }
    }
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Status updated successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', example: 'incident-uuid-123' },
        status: { type: 'string', example: 'resolved' },
        updatedAt: { type: 'string', example: '2025-10-21T02:00:00.000Z' }
      }
    }
  })
  @ApiResponse({ 
    status: 404, 
    description: 'Incident not found' 
  })
  @ApiResponse({ 
    status: 403, 
    description: 'Forbidden - insufficient permissions' 
  })
  async updateStatus(
    @Param('id') id: string,
    @Body() updateStatusDto: UpdateIncidentStatusDto,
    @Request() req: any,
  ) {
    return this.incidentsService.updateStatus(id, updateStatusDto, req.user);
  }

  @Post(':id/attachments')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @UseInterceptors(FileInterceptor('file'))
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ 
    summary: 'Upload attachment to incident',
    description: 'Uploads a file attachment to an incident. Supports images, documents, and other file types.'
  })
  @ApiParam({ name: 'id', type: String, description: 'Incident UUID', example: 'incident-uuid-123' })
  @ApiBody({
    description: 'File upload with optional metadata',
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
          description: 'File to upload'
        },
        meta: {
          type: 'string',
          description: 'JSON string with file metadata',
          example: '{"type": "evidence", "description": "Photo of the water leak"}'
        }
      },
      required: ['file']
    }
  })
  @ApiResponse({ 
    status: 201, 
    description: 'File uploaded successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', example: 'incident-uuid-123-1635724800000' },
        url: { type: 'string', example: '/uploads/incident-uuid-123/photo.jpg' },
        filename: { type: 'string', example: 'photo.jpg' },
        size: { type: 'number', example: 1024000 },
        mimetype: { type: 'string', example: 'image/jpeg' },
        uploadedAt: { type: 'string', example: '2025-10-21T03:00:00.000Z' },
        type: { type: 'string', example: 'evidence' },
        description: { type: 'string', example: 'Photo of the water leak' }
      }
    }
  })
  @ApiResponse({ 
    status: 404, 
    description: 'Incident not found' 
  })
  @ApiResponse({ 
    status: 403, 
    description: 'Forbidden - user can only upload to their own incidents' 
  })
  @HttpCode(HttpStatus.CREATED)
  async uploadAttachment(
    @Param('id') id: string,
    @UploadedFile() file: any,
    @Body('meta') meta?: string,
    @Request() req?: any,
  ) {
    const metadata = meta ? JSON.parse(meta) : {};
    return this.incidentsService.uploadAttachment(id, file, metadata, req.user);
  }
}