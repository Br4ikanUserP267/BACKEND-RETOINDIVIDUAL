---
noteId: "a4cccda0aee311f0b3c5d9c5c75a75ca"
tags: []

---

# 📚 Kodo-Takai Backend - Documentación Completa de APIs

## 🌐 **URL Base de la API**
```
http://localhost:3000
```

## 📖 **Documentación Interactiva**
```
http://localhost:3000/api-docs
```

---

## 🔐 **AUTENTICACIÓN**

### 1. **POST** `/api/auth/login`
**Descripción:** Autentica un usuario y devuelve un token JWT.

#### **Request Body:**
```json
{
  "email": "john.doe@example.com",
  "password": "securePassword123"
}
```

#### **Response 200 (Success):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user-uuid-123",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "role": "user"
  }
}
```

#### **Response 401 (Error):**
```json
{
  "statusCode": 401,
  "message": "Invalid credentials",
  "error": "Unauthorized"
}
```

---

### 2. **POST** `/api/auth/register`
**Descripción:** Crea una nueva cuenta de usuario.

#### **Request Body:**
```json
{
  "name": "Jane Smith",
  "email": "jane.smith@example.com",
  "password": "securePassword123"
}
```

#### **Response 201 (Success):**
```json
{
  "id": "user-uuid-456",
  "name": "Jane Smith",
  "email": "jane.smith@example.com",
  "role": "user",
  "createdAt": "2025-10-21T00:00:00.000Z"
}
```

#### **Response 400 (Error):**
```json
{
  "statusCode": 400,
  "message": "User with this email already exists",
  "error": "Bad Request"
}
```

---

### 3. **GET** `/api/auth/profile`
**Descripción:** Obtiene el perfil del usuario autenticado.
**Autenticación:** Requerida (Bearer Token)

#### **Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

#### **Response 200 (Success):**
```json
{
  "id": "user-uuid-123",
  "name": "John Doe",
  "email": "john.doe@example.com",
  "role": "user",
  "createdAt": "2025-10-21T00:00:00.000Z"
}
```

---

## 👥 **USUARIOS**

### 4. **GET** `/api/users/:id`
**Descripción:** Obtiene información pública de un usuario.

#### **Parámetros:**
- `id` (string): UUID del usuario

#### **Response 200 (Success):**
```json
{
  "id": "user-uuid-123",
  "name": "John Doe",
  "email": "john.doe@example.com"
}
```

---

## 🚨 **INCIDENTES**

### 5. **POST** `/api/incidents`
**Descripción:** Crea una nueva incidencia.
**Autenticación:** Requerida (Bearer Token)

#### **Request Body:**
```json
{
  "name": "Water leak on Main Street",
  "serviceType": "water",
  "location": "Main Street #123, Downtown",
  "description": "Large water leak causing street flooding",
  "client": {
    "id": "client-uuid-123",
    "name": "John Doe",
    "email": "john.doe@example.com"
  }
}
```

#### **Response 201 (Success):**
```json
{
  "id": "incident-uuid-123",
  "name": "Water leak on Main Street",
  "serviceType": "water",
  "location": "Main Street #123, Downtown",
  "description": "Large water leak causing street flooding",
  "status": "open",
  "priority": "medium",
  "client": {
    "id": "client-uuid-123",
    "name": "John Doe",
    "email": "john.doe@example.com"
  },
  "createdAt": "2025-10-21T00:00:00.000Z",
  "updatedAt": "2025-10-21T00:00:00.000Z"
}
```

---

### 6. **GET** `/api/incidents`
**Descripción:** Lista incidencias con filtros y paginación.
**Autenticación:** Requerida (Bearer Token)

#### **Query Parameters:**
- `page` (number, opcional): Número de página (default: 1)
- `pageSize` (number, opcional): Elementos por página (default: 10, max: 100)
- `clientId` (string, opcional): Filtrar por ID del cliente
- `status` (string, opcional): Filtrar por estado (`open`, `in_progress`, `resolved`, `closed`)
- `serviceType` (string, opcional): Filtrar por tipo de servicio (`water`, `electricity`, `transport`, `other`)

#### **Ejemplo de URL:**
```
GET /api/incidents?page=1&pageSize=10&status=open&serviceType=water
```

#### **Response 200 (Success):**
```json
{
  "items": [
    {
      "id": "incident-uuid-123",
      "name": "Water leak on Main Street",
      "serviceType": "water",
      "location": "Main Street #123, Downtown",
      "description": "Large water leak causing street flooding",
      "status": "open",
      "priority": "medium",
      "client": {
        "id": "client-uuid-123",
        "name": "John Doe",
        "email": "john.doe@example.com"
      },
      "createdAt": "2025-10-21T00:00:00.000Z",
      "updatedAt": "2025-10-21T00:00:00.000Z"
    }
  ],
  "total": 25,
  "page": 1,
  "pageSize": 10,
  "totalPages": 3
}
```

---

### 7. **GET** `/api/incidents/stats`
**Descripción:** Obtiene estadísticas de incidencias.
**Autenticación:** Requerida (Bearer Token)

#### **Query Parameters:**
- `clientId` (string, opcional): Filtrar estadísticas por cliente (solo admin)

#### **Response 200 (Success):**
```json
{
  "total": 50,
  "open": 15,
  "in_progress": 10,
  "resolved": 20,
  "closed": 5,
  "byServiceType": {
    "water": 20,
    "electricity": 15,
    "transport": 10,
    "other": 5
  }
}
```

---

### 8. **GET** `/api/incidents/:id`
**Descripción:** Obtiene detalles de una incidencia específica.
**Autenticación:** Requerida (Bearer Token)

#### **Parámetros:**
- `id` (string): UUID de la incidencia

#### **Response 200 (Success):**
```json
{
  "id": "incident-uuid-123",
  "name": "Water leak on Main Street",
  "serviceType": "water",
  "location": "Main Street #123, Downtown",
  "description": "Large water leak causing street flooding",
  "status": "open",
  "priority": "medium",
  "assignedTo": null,
  "client": {
    "id": "client-uuid-123",
    "name": "John Doe",
    "email": "john.doe@example.com"
  },
  "grade": null,
  "createdAt": "2025-10-21T00:00:00.000Z",
  "updatedAt": "2025-10-21T00:00:00.000Z"
}
```

---

### 9. **PUT** `/api/incidents/:id`
**Descripción:** Actualiza una incidencia existente.
**Autenticación:** Requerida (Bearer Token)

#### **Request Body:**
```json
{
  "name": "Updated: Water leak on Main Street",
  "location": "Main Street #123, Downtown (near park)",
  "description": "Large water leak causing street flooding - emergency repair needed",
  "status": "in_progress",
  "priority": "high"
}
```

#### **Response 200 (Success):**
```json
{
  "id": "incident-uuid-123",
  "name": "Updated: Water leak on Main Street",
  "serviceType": "water",
  "location": "Main Street #123, Downtown (near park)",
  "description": "Large water leak causing street flooding - emergency repair needed",
  "status": "in_progress",
  "priority": "high",
  "updatedAt": "2025-10-21T01:00:00.000Z"
}
```

---

### 10. **PATCH** `/api/incidents/:id/status`
**Descripción:** Actualiza el estado de una incidencia.
**Autenticación:** Requerida (Bearer Token)

#### **Request Body:**
```json
{
  "status": "resolved",
  "comment": "Water leak has been repaired and street cleaned"
}
```

#### **Response 200 (Success):**
```json
{
  "id": "incident-uuid-123",
  "status": "resolved",
  "updatedAt": "2025-10-21T02:00:00.000Z"
}
```

---

### 11. **POST** `/api/incidents/:id/attachments`
**Descripción:** Sube un archivo adjunto a una incidencia.
**Autenticación:** Requerida (Bearer Token)
**Content-Type:** `multipart/form-data`

#### **Form Data:**
- `file` (archivo): Archivo a subir
- `meta` (string, opcional): JSON con metadata del archivo

#### **Ejemplo de metadata:**
```json
{
  "type": "evidence",
  "description": "Photo of the water leak"
}
```

#### **Response 201 (Success):**
```json
{
  "id": "incident-uuid-123-1635724800000",
  "url": "/uploads/incident-uuid-123/photo.jpg",
  "filename": "photo.jpg",
  "size": 1024000,
  "mimetype": "image/jpeg",
  "uploadedAt": "2025-10-21T03:00:00.000Z",
  "type": "evidence",
  "description": "Photo of the water leak"
}
```

---

## 🏥 **SALUD DE LA APLICACIÓN**

### 12. **GET** `/health`
**Descripción:** Verifica el estado de la aplicación.

#### **Response 200 (Success):**
```json
{
  "status": "ok",
  "timestamp": "2025-10-21T00:00:00.000Z",
  "service": "Kodo-Takai Backend",
  "version": "1.0.0"
}
```

---

## 📋 **ENUMS Y CONSTANTES**

### **Service Types:**
- `water` - Servicios de agua
- `electricity` - Servicios eléctricos
- `transport` - Transporte público
- `other` - Otros servicios

### **Incident Status:**
- `open` - Abierta (nueva incidencia)
- `in_progress` - En progreso (siendo atendida)
- `resolved` - Resuelta
- `closed` - Cerrada

### **Priority Levels:**
- `low` - Baja prioridad
- `medium` - Prioridad media (por defecto)
- `high` - Alta prioridad

---

## 🔒 **AUTENTICACIÓN Y AUTORIZACIÓN**

### **JWT Token:**
- Incluir en todas las rutas protegidas
- Header: `Authorization: Bearer <token>`
- Tiempo de expiración: 24 horas (configurable)

### **Roles de Usuario:**
- `user` - Usuario regular (puede crear y ver sus propias incidencias)
- `admin` - Administrador (puede ver y gestionar todas las incidencias)

### **Permisos:**
- Los usuarios solo pueden ver y modificar sus propias incidencias
- Los administradores pueden ver y modificar cualquier incidencia
- Los estadísticas están filtradas por usuario (excepto para admin)

---

## ⚠️ **CÓDIGOS DE ESTADO HTTP**

| Código | Descripción |
|--------|-------------|
| 200 | Éxito - Operación completada |
| 201 | Creado - Recurso creado exitosamente |
| 400 | Solicitud incorrecta - Error de validación |
| 401 | No autorizado - Token inválido o faltante |
| 403 | Prohibido - Sin permisos suficientes |
| 404 | No encontrado - Recurso no existe |
| 500 | Error interno del servidor |

---

## 🧪 **EJEMPLOS DE USO**

### **Flujo completo de autenticación e incidencia:**

1. **Registrarse:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

2. **Iniciar sesión:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

3. **Crear incidencia:**
```bash
curl -X POST http://localhost:3000/api/incidents \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Water leak","serviceType":"water","location":"Main St","description":"Emergency","client":{"id":"user-id","name":"John","email":"john@example.com"}}'
```

4. **Listar incidencias:**
```bash
curl -X GET "http://localhost:3000/api/incidents?page=1&pageSize=10" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## 🔧 **CONFIGURACIÓN Y VARIABLES DE ENTORNO**

```bash
# Base de datos
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=kodo_takai_db
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=password123

# Aplicación
NODE_ENV=development
PORT=3000

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=24h
```

---

## 📞 **SOPORTE Y CONTACTO**

Para más información o soporte técnico:
- Documentación interactiva: `http://localhost:3000/api-docs`
- Repositorio: [GitHub](https://github.com/villegas07/Kodo-Takai-Backend)
- Email: [correo de soporte]

---

**Última actualización:** Octubre 2025
**Versión de la API:** 1.0.0