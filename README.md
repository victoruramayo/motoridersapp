# Moto Riders Management API

API REST para la gestión de clientes de una tienda de motos, construida con NestJS, Serverless Framework y DynamoDB.

## 🚀 Tecnologías

- **NestJS** v11 - Framework backend
- **Serverless Framework** - Despliegue serverless
- **DynamoDB** - Base de datos NoSQL
- **Docker** - Contenedores para desarrollo local
- **TypeScript** - Lenguaje de programación
- **Jest** - Testing

## 📋 Requisitos Previos

- Node.js >= 18
- Docker y Docker Compose
- npm o yarn

## 🛠️ Instalación

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd moto-riders-managment-app
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
cp .env.example .env.local
```

## 🏃 Ejecutar el Proyecto (Local)

> ⚠️ **Nota**: Por el momento, el proyecto solo está configurado para ejecución local. El despliegue a AWS está pendiente de configuración.

### 1. Iniciar DynamoDB Local (Docker)

```bash
docker-compose up -d
```

### 2. Crear tablas y seed de datos

```bash
npx serverless dynamodb start --migrate
```

Este comando crea la tabla `customers` con el índice GSI `CustomersByCreditIndex` e inserta datos de prueba.

### 3. Iniciar el servidor en modo desarrollo

```bash
npm run sls:offline
```

La API estará disponible en `http://localhost:3000/dev`

## 📚 API Endpoints

Base URL: `http://localhost:3000/dev`

### 🔍 Obtener todos los clientes

```bash
# Todos los clientes sin ordenar
curl http://localhost:3000/dev/customers

# Clientes con crédito primero (DESC)
curl http://localhost:3000/dev/customers?orderBy=hasAvailableCredit&orderType=desc

# Clientes sin crédito primero (ASC)
curl http://localhost:3000/dev/customers?orderBy=hasAvailableCredit&orderType=asc
```

**Query Parameters:**
- `orderBy`: Campo de ordenamiento (`hasAvailableCredit`)
- `orderType`: Dirección (`asc` | `desc`)

---

### 🔍 Obtener un cliente por ID

```bash
curl http://localhost:3000/dev/customers/550e8400-e29b-41d4-a716-446655440001
```

---

### ✨ Crear un cliente

```bash
curl -X POST http://localhost:3000/dev/customers \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "Test",
    "email": "test@gmail.com",
    "phone": "+523312345678",
    "address": "Av. Chapultepec 500",
    "city": "Guadalajara",
    "postalCode": "44100"
  }'
```

**Campos requeridos:** `firstName`, `lastName`, `email`, `phone`, `address`, `city`, `postalCode`

---

### 🔄 Actualizar un cliente (PUT idempotente)

```bash
curl -X PUT http://localhost:3000/dev/customers/22732938-2b29-4b98-9b12-4a20a12287de \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test mod",
    "lastName": "Test",
    "email": "test@gmail.com",
    "phone": "+523312345678",
    "address": "Av. Chapultepec 500",
    "city": "Guadalajara",
    "postalCode": "44100"
  }'
```

⚠️ **Nota:** Todos los campos son requeridos. El campo `hasAvailableCredit` se preserva y solo se modifica con el endpoint de grant credit.

---

### 💳 Otorgar crédito a un cliente

```bash
curl -X POST http://localhost:3000/dev/customers/550e8400-e29b-41d4-a716-446655440001/grant-credit
```

---

### 🗑️ Eliminar un cliente

```bash
curl -X DELETE http://localhost:3000/dev/customers/550e8400-e29b-41d4-a716-446655440001
```

---

## 🧪 Testing

```bash
# Tests unitarios
npm test

# Tests en modo watch
npm run test:watch

# Coverage
npm run test:cov

# Tests e2e
npm run test:e2e
```

## 🏗️ Arquitectura

El proyecto sigue **Domain-Driven Design (DDD)** y **Clean Architecture**:

```
src/
├── common/                      # Código compartido
│   ├── domain/
│   │   └── criteria/           # Patrón Criteria para queries
│   └── filters/                # Exception filters
├── customers/                   # Bounded Context de Customers
│   ├── application/            # Casos de uso
│   │   └── use-cases/
│   ├── domain/                 # Lógica de negocio
│   │   ├── entities/          # Entidades
│   │   ├── value-objects/     # Value Objects
│   │   └── repositories/      # Interfaces de repositorios
│   └── infrastructure/         # Implementaciones
│       ├── persistence/
│       │   └── dynamodb/      # Repositorio DynamoDB
│       └── web/
│           ├── controllers/   # Controladores NestJS
│           └── dtos/          # DTOs de validación
```

### Capas:

- **Domain**: Lógica de negocio pura, sin dependencias externas
- **Application**: Casos de uso que orquestan el dominio
- **Infrastructure**: Implementaciones técnicas (BD, API, etc.)

### Patrones implementados:

- **Repository Pattern**: Abstracción del acceso a datos
- **Value Objects**: Validación y encapsulación de primitivos
- **Criteria Pattern**: Queries dinámicas con ordenamiento
- **Dependency Injection**: IoC con NestJS
- **DTO Pattern**: Validación en capa de presentación
- **Single Responsibility**: Métodos pequeños y enfocados

## 🗄️ DynamoDB

### Tabla: customers

**Primary Key:**
- `id` (String, HASH)

**Global Secondary Index: CustomersByCreditIndex**
- Partition Key: `creditStatus` (String) - `"CREDIT_STATUS"`
- Sort Key: `hasAvailableCreditByCustomer` (String) - `"{0|1}_{customerId}"`


## 📝 Notas

- Los clientes nuevos tienen `hasAvailableCredit: false` por defecto
- PUT requiere todos los campos (idempotente)
- Validación en dos capas: DTOs (infrastructure) y Value Objects (domain)
- Seed data incluye 5 clientes de prueba (3 con crédito, 2 sin crédito)

