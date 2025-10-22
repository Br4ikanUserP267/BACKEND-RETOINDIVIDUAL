import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  UseGuards,
  Request,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { 
  ApiTags, 
  ApiOperation, 
  ApiResponse, 
  ApiBearerAuth,
  ApiBody,
  ApiParam
} from '@nestjs/swagger';
import { LoginDto, RegisterDto } from '../dto/auth.dto';
import { AuthService } from '../services/auth.service';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';

@ApiTags('auth')
@Controller('api/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @ApiOperation({ 
    summary: 'User login',
    description: 'Authenticates a user and returns a JWT token for accessing protected endpoints.'
  })
  @ApiBody({
    type: LoginDto,
    description: 'Login credentials',
    examples: {
      example1: {
        summary: 'Valid user login',
        value: {
          email: 'john.doe@example.com',
          password: 'password123'
        }
      }
    }
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Login successful',
    schema: {
      type: 'object',
      properties: {
        token: { 
          type: 'string', 
          example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
          description: 'JWT token for authentication'
        },
        user: {
          type: 'object',
          properties: {
            id: { type: 'string', example: 'user-uuid-123' },
            name: { type: 'string', example: 'John Doe' },
            email: { type: 'string', example: 'john.doe@example.com' },
            role: { type: 'string', example: 'user' },
          },
        },
      },
    },
  })
  @ApiResponse({ 
    status: 401, 
    description: 'Invalid credentials',
    schema: {
      type: 'object',
      properties: {
        statusCode: { type: 'number', example: 401 },
        message: { type: 'string', example: 'Invalid credentials' },
        error: { type: 'string', example: 'Unauthorized' }
      }
    }
  })
  @ApiResponse({ 
    status: 400, 
    description: 'Bad request - validation error' 
  })
  @HttpCode(HttpStatus.OK)
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Post('register')
  @ApiOperation({ 
    summary: 'User registration',
    description: 'Creates a new user account in the system. Email must be unique.'
  })
  @ApiBody({
    type: RegisterDto,
    description: 'User registration data',
    examples: {
      example1: {
        summary: 'New user registration',
        value: {
          name: 'Jane Smith',
          email: 'jane.smith@example.com',
          password: 'securePassword123'
        }
      }
    }
  })
  @ApiResponse({ 
    status: 201, 
    description: 'User registered successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', example: 'user-uuid-456' },
        name: { type: 'string', example: 'Jane Smith' },
        email: { type: 'string', example: 'jane.smith@example.com' },
        role: { type: 'string', example: 'user' },
        createdAt: { type: 'string', example: '2025-10-21T00:00:00.000Z' }
      }
    }
  })
  @ApiResponse({ 
    status: 400, 
    description: 'Bad request - validation error or user already exists',
    schema: {
      type: 'object',
      properties: {
        statusCode: { type: 'number', example: 400 },
        message: { 
          type: 'string', 
          example: 'User with this email already exists' 
        },
        error: { type: 'string', example: 'Bad Request' }
      }
    }
  })
  @HttpCode(HttpStatus.CREATED)
  async register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ 
    summary: 'Get current user profile',
    description: 'Retrieves the profile information of the currently authenticated user.'
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Profile retrieved successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', example: 'user-uuid-123' },
        name: { type: 'string', example: 'John Doe' },
        email: { type: 'string', example: 'john.doe@example.com' },
        role: { type: 'string', example: 'user' },
        createdAt: { type: 'string', example: '2025-10-21T00:00:00.000Z' }
      }
    }
  })
  @ApiResponse({ 
    status: 401, 
    description: 'Unauthorized - missing or invalid token' 
  })
  async getProfile(@Request() req: any) {
    return this.authService.getProfile(req.user.id);
  }
}

@ApiTags('users')
@Controller('api/users')
export class UsersController {
  constructor(private readonly authService: AuthService) {}

  @Get(':id')
  @ApiOperation({ 
    summary: 'Get user public information',
    description: 'Retrieves public information about a user by their ID. Only returns non-sensitive data.'
  })
  @ApiParam({ 
    name: 'id', 
    type: String, 
    description: 'User UUID', 
    example: 'user-uuid-123' 
  })
  @ApiResponse({ 
    status: 200, 
    description: 'User information retrieved',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'string', example: 'user-uuid-123' },
        name: { type: 'string', example: 'John Doe' },
        email: { type: 'string', example: 'john.doe@example.com' }
      }
    }
  })
  @ApiResponse({ 
    status: 404, 
    description: 'User not found',
    schema: {
      type: 'object',
      properties: {
        statusCode: { type: 'number', example: 404 },
        message: { type: 'string', example: 'User not found' },
        error: { type: 'string', example: 'Not Found' }
      }
    }
  })
  async getUserById(@Param('id') id: string) {
    return this.authService.getUserPublicInfo(id);
  }
}