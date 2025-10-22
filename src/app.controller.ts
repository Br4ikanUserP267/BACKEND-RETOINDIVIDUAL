import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('app')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get()
  @ApiOperation({ summary: 'Get app information' })
  @ApiResponse({ status: 200, description: 'App information' })
  getHello() {
    return this.appService.get();
  }

  @Get('health')
  @ApiOperation({ summary: 'Health check endpoint' })
  @ApiResponse({ status: 200, description: 'Service is healthy' })
  healthCheck() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'Kodo-Takai Backend',
      version: '1.0.0',
    };
  }

  @Post()
  @ApiOperation({ summary: 'Post data to app' })
  @ApiResponse({ status: 200, description: 'Data processed' })
  postHello(@Body() body: any) {
    return this.appService.post(body);
  }
}
