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

## Producción
- Despliega `backend/` (Render, Railway, Fly.io…) con las mismas variables del `.env`.
- Backend: `CORS_ORIGIN` = URL real del frontend.
- Frontend: `VITE_API_URL` = URL real del backend.
