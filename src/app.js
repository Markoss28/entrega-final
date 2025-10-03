const express = require('express');
const exphbs = require('express-handlebars');
const path = require('path');
const cors = require('cors');
require('dotenv').config({ path: './config.env' });

// Importar configuración de base de datos
const connectDB = require('./config/database');

// Importar rutas
const apiProductsRoutes = require('./routes/api/products');
const apiCartsRoutes = require('./routes/api/carts');
const viewsIndexRoutes = require('./routes/views/index');
const viewsProductsRoutes = require('./routes/views/products');
const viewsCartsRoutes = require('./routes/views/carts');

// Conectar a la base de datos
connectDB();

const app = express();
const PORT = process.env.PORT || 8080;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Configurar Handlebars
const hbs = exphbs.create({
  extname: '.handlebars',
  defaultLayout: 'main',
  layoutsDir: path.join(__dirname, 'views/layouts'),
  partialsDir: path.join(__dirname, 'views/partials'),
  helpers: {
    // Helper para multiplicar (usado en el carrito)
    multiply: (a, b) => (a * b).toFixed(2),
    // Helper para formatear fechas
    formatDate: (date) => {
      return new Date(date).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    },
    // Helper para comparar valores
    eq: (a, b) => a === b
  }
});

app.engine('handlebars', hbs.engine);
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

// Rutas API
app.use('/api/products', apiProductsRoutes);
app.use('/api/carts', apiCartsRoutes);

// Rutas de vistas
app.use('/', viewsIndexRoutes);
app.use('/products', viewsProductsRoutes);
app.use('/carts', viewsCartsRoutes);

// Middleware para manejar rutas no encontradas
app.use('*', (req, res) => {
  res.status(404).render('error', {
    title: 'Página no encontrada',
    message: 'La página que buscas no existe'
  });
});

// Middleware para manejar errores
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).render('error', {
    title: 'Error interno del servidor',
    message: 'Ha ocurrido un error inesperado'
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
  console.log(`📊 Base de datos: ${process.env.MONGODB_URI}`);
  console.log(`🌍 Entorno: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;
