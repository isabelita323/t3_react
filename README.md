# Casa Áurea — PERN (PostgreSQL/Neon + Express + React + Node)

```
casa-aurea/
├── frontend/   React + Vite (tienda, login, registro, dashboard)
├── backend/    API Node.js + Express + Neon (autenticación con roles)
└── casa-aurea.code-workspace
```

## Abrir en VS Code
`File → Open Workspace from File…` y elige `casa-aurea.code-workspace`
(o simplemente abre la carpeta `casa-aurea`).

## Puesta en marcha (una sola vez)
1. Instala todo:
   ```bash
   npm run install:all
   ```
2. Backend: copia `backend/.env.example` a `backend/.env` y completa:
   - `DATABASE_URL` → connection string de Neon (Connect → Pooled connection)
   - `JWT_SECRET` → genera uno con
     `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`
   - `CORS_ORIGIN` → URL(s) del frontend (por defecto `http://localhost:5173`)
   - `ADMIN_EMAIL` / `ADMIN_PASSWORD` → tu usuario administrador
3. Crea la tabla y el admin en Neon:
   ```bash
   npm run db:migrate
   npm run db:seed-admin
   ```

## Desarrollo
```bash
npm run dev
```
Levanta la API en http://localhost:4000 y el frontend en http://localhost:5173.
Prueba la conexión a Neon en http://localhost:4000/api/health

## Roles
- **Registro público** → siempre crea un `customer`. El rol nunca lo decide el navegador.
- **Admin** → se crea con `npm run db:seed-admin`.
- Si alguien elige "Administrador" al iniciar sesión y su cuenta no lo es, el servidor lo rechaza.

## Endpoints
| Método | Ruta                      | Acceso   | Descripción                         |
|--------|---------------------------|----------|-------------------------------------|
| POST   | /api/auth/register        | público  | Crea cliente `{name,email,password}`|
| POST   | /api/auth/login           | público  | `{email,password,role?}` → token+user |
| POST   | /api/auth/forgot-password | público  | Respuesta genérica (aún sin correo) |
| GET    | /api/auth/me              | logueado | Usuario de la sesión                |
| GET    | /api/admin/users          | admin    | Ejemplo de ruta solo para admin     |

## Producción en Vercel

Despliega el monorepo como **dos proyectos Vercel**, ambos conectados al mismo repositorio:

1. **API**: crea un proyecto con Root Directory `backend`. Vercel detectará Express. Configura estas variables en Production (y también en Preview si vas a probar previews):
   - `DATABASE_URL` → cadena de conexión de Neon.
   - `JWT_SECRET` → secreto aleatorio largo; no reutilices el de desarrollo.
   - `JWT_EXPIRES_IN` → `7d` (opcional).
   - `CORS_ORIGIN` → origen exacto del frontend, por ejemplo `https://casa-aurea.vercel.app` (sin `/` final). Puedes separar varios orígenes con comas.
2. **Frontend**: crea otro proyecto desde el mismo repositorio con Root Directory `frontend`. Vercel detectará Vite. Configura `VITE_API_URL` con el origen del proyecto de API, por ejemplo `https://casa-aurea-api.vercel.app` (sin `/api` ni `/` final).
3. En Neon, ejecuta las migraciones y crea el administrador usando las variables seguras de `backend/.env`:
   ```bash
   npm run db:migrate
   npm run db:seed-admin
   ```
4. Despliega primero la API y luego el frontend. Si cambias variables de entorno en Vercel, vuelve a desplegar el proyecto correspondiente.

El frontend usa `http://localhost:4000` en desarrollo. En producción, `VITE_API_URL` debe apuntar al dominio de la API. No subas archivos `.env` ni pegues sus valores en el chat. La configuración de dos proyectos es necesaria en Vercel para este monorepo; no hace falta crear un `vercel.json` con una propiedad `services`.
