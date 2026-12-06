# beadi — E-commerce Navideño de Hama Beads

Plataforma de comercio electrónico en **Soles (PEN / S/)** con temática navideña para **beadi**, estructurada en **3 repositorios/submódulos independientes**:

- `backend/` (puerto `4000`): API REST en Express + TypeScript + SQLite nativo (`node:sqlite`) + carga de imágenes (`/uploads`).
- `store/` (puerto `3000`): Tienda pública navideña **beadi** (React + Vite + Tailwind CSS) con carrito y envío de pedido a WhatsApp (`+51 987 552 059`).
- `admin/` (puerto `3001`): Panel administrativo protegido para gestionar productos, colecciones, pedidos de WhatsApp e inventario.

## Arranque Rápido en Local

```powershell
# 1. Instalar dependencias de raíz y los 3 proyectos (si aún no están instaladas)
npm run install:all

# 2. Levantar API (:4000), Tienda (:3000) y Admin (:3001) simultáneamente
npm run dev
```

### URLs y Credenciales Iniciales
- **Tienda pública (`beadi`):** `http://localhost:3000`
- **Panel Admin:** `http://localhost:3001`
  - **Correo:** `admin@beadi.pe`
  - **Contraseña:** `beadi2026`
- **API Backend:** `http://localhost:4000/api/health`
- **WhatsApp de pedidos configurado:** `+51 987 552 059` (`https://wa.me/51987552059`)

## Cómo enlazar `backend/`, `store/` y `admin/` como Submódulos Git en GitHub

Cada carpeta (`backend/`, `store/`, `admin/`) ya cuenta con su propio repositorio Git independiente (`main`) y su commit inicial. Cuando crees los 3 repositorios vacíos en GitHub:

1. Sube cada proyecto a su repositorio remoto y regístralos en `.gitmodules` usando el script incluido:

```powershell
.\scripts\link-submodules.ps1 `
  -BackendUrl "https://github.com/Rodriguez-Workspace/beadi-backend.git" `
  -StoreUrl   "https://github.com/Rodriguez-Workspace/beadi-store.git" `
  -AdminUrl   "https://github.com/Rodriguez-Workspace/beadi-admin.git"
```

2. O manualmente:
   - Haz `git remote add origin <URL>` y `git push -u origin main` dentro de `backend/`, `store/` y `admin/`.
   - Luego desde la raíz `catalogo/`, registra cada submódulo en `.gitmodules` con `git submodule add <URL> <carpeta>`.
