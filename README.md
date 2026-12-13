# lab-presupuesto-api

API REST de finanzas personales construida como proyecto de laboratorio para practicar arquitectura backend con **NestJS**, **TypeScript**, **PostgreSQL**, **Prisma ORM 8** y **Docker**.

## Stack tecnológico

- **Framework:** NestJS 12 (ESM) + TypeScript
- **Base de datos y ORM:** PostgreSQL 17 (Docker Compose) + Prisma ORM 8 (`@prisma/orm-postgres`)
- **Autenticación y seguridad:** JWT (`@nestjs/jwt`) + hashing de contraseñas con **Argon2id** (`argon2`)
- **Validación:** `class-validator` + `class-transformer` con `ValidationPipe` global
- **Testing y calidad:** Vitest (`npm test`), Oxlint (`npm run lint`)

## Decisiones de diseño

- **Dinero en céntimos (`Int`):** los montos se almacenan como enteros positivos en céntimos para evitar errores de redondeo de punto flotante y se formatean al responder en reportes.
- **Movimientos inmutables:** los ingresos y gastos no se editan ni se eliminan una vez registrados.
- **Aislamiento por usuario:** cada usuario autenticado opera únicamente sobre su propio perfil (`/users/me`) y sus propios movimientos/reportes usando el `sub` del JWT.
- **Identificadores UUID e índice compuesto:** `User` y `Movimiento` usan `UUID`, con un índice compuesto `(userId, fecha)` en `movimientos` para optimizar consultas y filtros por rango de fechas.

## Requisitos previos

- Node.js 22+
- Docker y Docker Compose

## Puesta en marcha

1. **Clonar e instalar dependencias:**
   ```bash
   npm install
   ```

2. **Configurar variables de entorno:**
   ```bash
   cp .env.example .env
   ```
   Ajusta `DATABASE_URL` (puerto `5433` si usas el `compose.yaml` incluido) y define un `JWT_SECRET` seguro.

3. **Levantar PostgreSQL con Docker:**
   ```bash
   docker compose up -d
   ```

4. **Emitir contrato de Prisma 8 y crear tablas:**
   ```bash
   npx prisma contract emit
   npx prisma db init
   ```

5. **Ejecutar la aplicación:**
   ```bash
   # Desarrollo (watch mode)
   npm run start:dev

   # Producción
   npm run build
   npm run start:prod
   ```

## Endpoints principales

### Autenticación (`/auth`)
- `POST /auth/register` — Registra un usuario (`nombre`, `email`, `password`) y devuelve `{ access_token }`.
- `POST /auth/login` — Valida credenciales y devuelve `{ access_token }`.

### Usuarios (`/users`) — *Requiere `Authorization: Bearer <token>`*
- `GET /users/me` — Obtiene el perfil del usuario autenticado (sin `passwordHash`).
- `PATCH /users/me` — Actualiza parcialmente `nombre`, `email` o `password`.
- `DELETE /users/me` — Elimina la cuenta del usuario autenticado (y sus movimientos en cascada).

### Movimientos (`/movimientos`) — *Requiere `Authorization: Bearer <token>`*
- `POST /movimientos` — Registra un movimiento (`tipo`: `Ingreso` | `Gasto`, `monto` entero > 0 en céntimos, `categoria`, `descripcion?`, `fecha` ISO).
- `GET /movimientos` — Lista movimientos del usuario con filtros opcionales por query: `?tipo=&categoria=&desde=&hasta=`.
- `GET /movimientos/:id` — Obtiene un movimiento por UUID si pertenece al usuario autenticado.

### Reportes (`/reportes`) — *Requiere `Authorization: Bearer <token>`*
- `GET /reportes` — Devuelve `{ ingresos, gastos, balanceTotal }` formateados a 2 decimales para el usuario autenticado.

## Scripts de verificación

```bash
npm run build   # Compila el proyecto
npm run lint    # Ejecuta oxlint con chequeo de tipos
npm test        # Ejecuta tests unitarios con Vitest
```
