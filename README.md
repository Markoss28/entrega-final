# Entrega Final - Programación Backend I

Sistema de gestión de productos y carritos de compras desarrollado con Node.js, Express, MongoDB y Handlebars.

## 🚀 Características

### Productos
- ✅ **Filtros avanzados**: Por categoría y disponibilidad
- ✅ **Paginación**: Navegación completa con información de páginas
- ✅ **Ordenamiento**: Ascendente y descendente por precio
- ✅ **Búsqueda**: Por categoría o estado de disponibilidad
- ✅ **API RESTful**: Endpoints completos para CRUD

### Carritos
- ✅ **Gestión completa**: Agregar, actualizar, eliminar productos
- ✅ **Operaciones avanzadas**: Actualizar cantidad, vaciar carrito
- ✅ **Referencias**: Productos con populate para información completa
- ✅ **Validaciones**: Stock disponible y productos existentes

### Vistas
- ✅ **Interfaz moderna**: Bootstrap 5 con diseño responsivo
- ✅ **Navegación intuitiva**: Filtros, paginación y búsqueda
- ✅ **Detalles de producto**: Vista individual con información completa
- ✅ **Carrito interactivo**: Gestión en tiempo real

## 📋 Requisitos

- Node.js (v14 o superior)
- MongoDB (v4.4 o superior)
- npm o yarn

## 🛠️ Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd entrega-final
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   ```bash
   # Copiar el archivo de configuración
   cp config.env .env
   
   # Editar las variables según tu configuración
   MONGODB_URI=mongodb://localhost:27017/entrega_final
   PORT=8080
   NODE_ENV=development
   ```

4. **Iniciar MongoDB**
   ```bash
   # En Windows
   net start MongoDB
   
   # En macOS/Linux
   sudo systemctl start mongod
   ```

5. **Sembrar la base de datos (opcional)**
   ```bash
   npm run seed
   ```

6. **Iniciar el servidor**
   ```bash
   # Modo desarrollo
   npm run dev
   
   # Modo producción
   npm start
   ```

## 🌐 URLs Disponibles

### Vistas Web
- **Página principal**: http://localhost:8080
- **Lista de productos**: http://localhost:8080/products
- **Detalle de producto**: http://localhost:8080/products/:id
- **Lista de carritos**: http://localhost:8080/carts
- **Carrito específico**: http://localhost:8080/carts/:id

### API Endpoints

#### Productos
- `GET /api/products` - Listar productos con filtros y paginación
- `GET /api/products/:pid` - Obtener producto específico
- `POST /api/products` - Crear nuevo producto
- `PUT /api/products/:pid` - Actualizar producto
- `DELETE /api/products/:pid` - Eliminar producto

#### Carritos
- `GET /api/carts/:cid` - Obtener carrito con productos completos
- `POST /api/carts` - Crear nuevo carrito
- `POST /api/carts/:cid/products/:pid` - Agregar producto al carrito
- `PUT /api/carts/:cid` - Actualizar todos los productos del carrito
- `PUT /api/carts/:cid/products/:pid` - Actualizar cantidad de producto
- `DELETE /api/carts/:cid/products/:pid` - Eliminar producto del carrito
- `DELETE /api/carts/:cid` - Vaciar carrito

## 📊 Parámetros de Consulta

### GET /api/products
- `limit` (opcional): Número de productos por página (default: 10)
- `page` (opcional): Número de página (default: 1)
- `sort` (opcional): Ordenamiento por precio (`asc` o `desc`)
- `query` (opcional): Filtro por categoría o disponibilidad

### Ejemplos de uso:
```bash
# Obtener 5 productos de la página 2, ordenados por precio descendente
GET /api/products?limit=5&page=2&sort=desc

# Filtrar productos disponibles
GET /api/products?query=available

# Filtrar por categoría de electrónicos
GET /api/products?query=electronics
```

## 📝 Formato de Respuesta

### Productos con Paginación
```json
{
  "status": "success",
  "payload": [...],
  "totalPages": 5,
  "prevPage": 2,
  "nextPage": 4,
  "page": 3,
  "hasPrevPage": true,
  "hasNextPage": true,
  "prevLink": "http://localhost:8080/api/products?page=2",
  "nextLink": "http://localhost:8080/api/products?page=4"
}
```

## 🗂️ Estructura del Proyecto

```
entrega-final/
├── src/
│   ├── config/
│   │   └── database.js          # Configuración de MongoDB
│   ├── models/
│   │   ├── Product.js           # Modelo de productos
│   │   └── Cart.js              # Modelo de carritos
│   ├── routes/
│   │   ├── api/
│   │   │   ├── products.js      # Rutas API de productos
│   │   │   └── carts.js         # Rutas API de carritos
│   │   └── views/
│   │       ├── index.js         # Rutas de vista principal
│   │       ├── products.js      # Rutas de vista de productos
│   │       └── carts.js         # Rutas de vista de carritos
│   ├── views/
│   │   ├── layouts/
│   │   │   └── main.handlebars  # Layout principal
│   │   ├── index.handlebars     # Página principal
│   │   ├── products.handlebars  # Lista de productos
│   │   ├── product-detail.handlebars # Detalle de producto
│   │   ├── cart.handlebars      # Vista de carrito
│   │   ├── carts-list.handlebars # Lista de carritos
│   │   └── error.handlebars     # Página de error
│   ├── scripts/
│   │   └── seed.js              # Script para sembrar datos
│   └── app.js                   # Aplicación principal
├── config.env                   # Variables de entorno
├── package.json                 # Dependencias y scripts
└── README.md                    # Este archivo
```

## 🎯 Funcionalidades Implementadas

### ✅ Requisitos Obligatorios

1. **GET /api/products con filtros y paginación**
   - Parámetros: `limit`, `page`, `sort`, `query`
   - Respuesta estructurada con información de paginación
   - Filtros por categoría y disponibilidad
   - Ordenamiento ascendente/descendente por precio

2. **Endpoints de carritos**
   - `DELETE /api/carts/:cid/products/:pid` - Eliminar producto
   - `PUT /api/carts/:cid` - Actualizar todos los productos
   - `PUT /api/carts/:cid/products/:pid` - Actualizar cantidad
   - `DELETE /api/carts/:cid` - Vaciar carrito

3. **Modelo de carritos con referencias**
   - Productos con referencia al modelo Product
   - Populate para obtener información completa

4. **Vistas con Handlebars**
   - `index.handlebars` con paginación
   - Detalle de producto individual
   - Vista de carrito específico
   - Botones para agregar al carrito

### 🚀 Características Adicionales

- **Interfaz moderna** con Bootstrap 5
- **Notificaciones** de éxito/error
- **Validaciones** de stock y productos
- **Script de seeding** para datos de ejemplo
- **Manejo de errores** robusto
- **Documentación** completa

## 🧪 Testing

Para probar la funcionalidad:

1. **Iniciar el servidor**
   ```bash
   npm run dev
   ```

2. **Acceder a las vistas**
   - http://localhost:8080 - Página principal
   - http://localhost:8080/products - Lista de productos

3. **Probar la API**
   ```bash
   # Obtener productos con filtros
   curl "http://localhost:8080/api/products?limit=5&sort=desc"
   
   # Crear un carrito
   curl -X POST http://localhost:8080/api/carts
   
   # Agregar producto al carrito
   curl -X POST http://localhost:8080/api/carts/{cartId}/products/{productId}
   ```

## 📚 Tecnologías Utilizadas

- **Backend**: Node.js, Express.js
- **Base de datos**: MongoDB, Mongoose
- **Frontend**: Handlebars, Bootstrap 5
- **Herramientas**: Nodemon, dotenv, cors

## 👨‍💻 Autor

Desarrollado como entrega final para el curso de Programación Backend I.

---

**Nota**: Asegúrate de tener MongoDB ejecutándose antes de iniciar la aplicación. El script de seeding creará datos de ejemplo para probar todas las funcionalidades.
