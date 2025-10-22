# Kodo-Takai Backend API

## Overview

This is the backend API for the Public Incidents System (Kodo-Takai). It provides endpoints for managing incidents, user authentication, and file uploads.

## Features

- User authentication with JWT tokens
- Incident management (CRUD operations)
- File upload support for incident attachments
- Comprehensive validation and error handling
- Swagger/OpenAPI documentation
- PostgreSQL database with TypeORM
- Docker containerization support

## Environment Setup

1. Copy `.env.example` to `.env` and configure your environment variables:
   ```bash
   cp .env.example .env
   ```

2. Update the database configuration in `.env`:
   ```
   DATABASE_HOST=localhost
   DATABASE_PORT=5432
   DATABASE_NAME=kodo_takai_db
   DATABASE_USERNAME=postgres
   DATABASE_PASSWORD=password123
   ```

## Running the Application

### Development Mode
```bash
npm run start:dev
```

### Docker Development
```bash
docker-compose up
```

### Production Mode
```bash
npm run build
npm run start:prod
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/profile` - Get current user profile

### Users
- `GET /api/users/:id` - Get user public information

### Incidents
- `POST /api/incidents` - Create new incident
- `GET /api/incidents` - List incidents with pagination and filters
- `GET /api/incidents/:id` - Get incident details
- `PUT /api/incidents/:id` - Update incident
- `PATCH /api/incidents/:id/status` - Update incident status
- `POST /api/incidents/:id/attachments` - Upload attachment
- `GET /api/incidents/stats` - Get incident statistics

### Application
- `GET /` - Application information
- `GET /health` - Health check endpoint

## Authentication

All incident endpoints require Bearer token authentication. Include the JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Service Types

The system supports the following service types:
- `water` - Water service issues
- `electricity` - Electrical service issues  
- `transport` - Transportation issues
- `other` - Other service issues

## Incident Status

Incidents can have the following statuses:
- `open` - Newly created incident
- `in_progress` - Incident being worked on
- `resolved` - Incident has been resolved
- `closed` - Incident is closed

## Incident Priorities

- `low` - Low priority
- `medium` - Medium priority (default)
- `high` - High priority

## API Documentation

Once the application is running, visit:
- Swagger UI: `http://localhost:3000/docs`

## Database Schema

### Clients Table
- `id` (UUID, Primary Key)
- `name` (String, Required)
- `email` (String, Required, Unique)
- `password` (String, Hidden)
- `role` (String, Default: 'user')
- `dni` (String, Optional)
- `phone` (String, Optional)
- `address` (String, Optional)
- `createdAt` (Timestamp)
- `updatedAt` (Timestamp)

### Incidents Table
- `id` (UUID, Primary Key)
- `name` (String, Required)
- `location` (String, Required)
- `description` (Text, Required)
- `serviceType` (Enum: water|electricity|transport|other)
- `status` (Enum: open|in_progress|resolved|closed)
- `priority` (Enum: low|medium|high)
- `assignedTo` (String, Optional)
- `clientId` (UUID, Foreign Key)
- `createdAt` (Timestamp)
- `updatedAt` (Timestamp)

## Error Handling

The API returns standard HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (invalid/missing token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Internal Server Error

Error responses include a message describing the issue.

## File Uploads

File uploads are supported for incident attachments:
- Maximum file size: Configurable (default: 5MB)
- Supported formats: All formats
- Files are stored in `/uploads` directory
- Metadata can be included with uploads

## Development

### Installing Dependencies
```bash
npm install
```

### Database Migrations
```bash
npm run typeorm migration:generate -- src/database/migrations/InitialMigration
npm run typeorm migration:run
```

### Testing
```bash
npm run test
npm run test:e2e
npm run test:cov
```

## Production Deployment

1. Build the application:
   ```bash
   npm run build
   ```

2. Set production environment variables

3. Run database migrations:
   ```bash
   npm run typeorm migration:run
   ```

4. Start the application:
   ```bash
   npm run start:prod
   ```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

[Add license information here]