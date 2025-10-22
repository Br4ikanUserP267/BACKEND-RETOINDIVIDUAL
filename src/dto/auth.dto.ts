import { IsString, IsEmail, IsNotEmpty, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ 
    description: 'User email address for authentication',
    example: 'john.doe@example.com',
    format: 'email',
    type: 'string'
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ 
    description: 'User password for authentication',
    example: 'securePassword123',
    minLength: 1,
    type: 'string',
    format: 'password'
  })
  @IsString()
  @IsNotEmpty()
  password: string;
}

export class RegisterDto {
  @ApiProperty({ 
    description: 'Full name of the user',
    example: 'John Doe',
    minLength: 1,
    maxLength: 100,
    type: 'string'
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ 
    description: 'Unique email address for the user account',
    example: 'john.doe@example.com',
    format: 'email',
    type: 'string',
    uniqueItems: true
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ 
    description: 'Password for the user account (minimum 6 characters)',
    example: 'securePassword123',
    minLength: 6,
    type: 'string',
    format: 'password'
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  password: string;
}