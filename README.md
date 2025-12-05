# 📚 Quote Vault API - Backend

API REST para gestionar frases motivacionales.

## 🚀 Endpoints

### Quotes
- `GET /api/quotes` - Obtener todas las quotes (con filtros opcionales)
  - Query params: `?category=Inspiration&sortBy=likes`
- `GET /api/quotes/:id` - Obtener una quote específica
- `POST /api/quotes` - Crear nueva quote
- `PUT /api/quotes/:id/like` - Dar like a una quote
- `DELETE /api/quotes/:id` - Eliminar quote

### Stats
- `GET /api/stats` - Estadísticas generales

### Health
- `GET /health` - Health check

## 📝 Ejemplo de Request

### Crear Quote
```bash
POST /api/quotes
Content-Type: application/json

{
  "text": "Stay hungry, stay foolish",
  "author": "Steve Jobs",
  "category": "Inspiration"
}
```

## 🔧 Variables de Entorno

```env
PORT=4000
FRONTEND_URL=http://localhost:5173
NODE_ENV=production
```

## 🐳 Deploy en Coolify

**Configuración:**
- Tipo: 🐳 Dockerfile
- Puerto: 4000
- Variables de entorno:
  - `FRONTEND_URL`: URL de tu frontend deployado (ej: `https://tu-frontend.com`)

## 💻 Ejecutar Localmente

```bash
npm install
npm start
```

API disponible en: http://localhost:4000
