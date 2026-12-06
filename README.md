# beadi — E-commerce Navideño de Hama Beads

Plataforma de comercio electrónico en **Soles (PEN / S/)** con temática navideña para **beadi**, estructurada con **3 submódulos Git independientes**:

- `backend/` ([beadi-backend](https://github.com/Rodriguez-Workspace/beadi-backend), puerto `4000`): API REST en Express + TypeScript + SQLite nativo (`node:sqlite`) + carga de imágenes (`/uploads`).
- `store/` ([beadi-store](https://github.com/Rodriguez-Workspace/beadi-store), puerto `3000`): Tienda pública navideña **beadi** (React + Vite + Tailwind CSS) con carrito y envío de pedido a WhatsApp (`+51 987 552 059`).
- `admin/` ([beadi-admin](https://github.com/Rodriguez-Workspace/beadi-admin), puerto `3001`): Panel administrativo protegido para gestionar productos, colecciones, pedidos de WhatsApp e inventario.

## Clonar el Proyecto Completo

```powershell
git clone --recursive https://github.com/Rodriguez-Workspace/catalogo.git
```

## Arranque Rápido en Local

```powershell
# 1. Instalar dependencias de raíz y de los 3 submódulos
npm run install:all

# 2. Levantar API (:4000), Tienda (:3000) y Admin (:3001) simultáneamente
npm run dev

# Otros comandos útiles
npm run build   # Compila backend, store y admin
npm run seed    # Inicializa la base de datos si está vacía
```

### URLs y Credenciales Iniciales
- **Tienda pública (`beadi`):** `http://localhost:3000`
- **Panel Admin:** `http://localhost:3001`
  - **Correo:** `admin@beadi.pe`
  - **Contraseña:** `beadi2026`
- **API Backend:** `http://localhost:4000/api/health`
- **WhatsApp de pedidos configurado:** `+51 987 552 059` (`https://wa.me/51987552059`)
