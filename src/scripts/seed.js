const mongoose = require('mongoose');
const Product = require('../models/Product');
const Cart = require('../models/Cart');
require('dotenv').config({ path: '../config.env' });

// Datos de ejemplo para productos
const sampleProducts = [
  {
    title: 'iPhone 15 Pro',
    description: 'El iPhone más avanzado con chip A17 Pro y cámara de 48MP',
    price: 999.99,
    thumbnail: 'https://via.placeholder.com/300x300/007AFF/FFFFFF?text=iPhone+15+Pro',
    code: 'IPH15PRO',
    stock: 50,
    category: 'electronics',
    status: true
  },
  {
    title: 'MacBook Air M2',
    description: 'Laptop ultradelgada con chip M2 y pantalla Liquid Retina de 13.6"',
    price: 1199.99,
    thumbnail: 'https://via.placeholder.com/300x300/34C759/FFFFFF?text=MacBook+Air',
    code: 'MBAIRM2',
    stock: 25,
    category: 'electronics',
    status: true
  },
  {
    title: 'Camiseta Básica',
    description: 'Camiseta de algodón 100% orgánico, cómoda y duradera',
    price: 19.99,
    thumbnail: 'https://via.placeholder.com/300x300/FF3B30/FFFFFF?text=Camiseta',
    code: 'CAM001',
    stock: 100,
    category: 'clothing',
    status: true
  },
  {
    title: 'Jeans Clásicos',
    description: 'Jeans de corte clásico en denim azul, perfectos para cualquier ocasión',
    price: 49.99,
    thumbnail: 'https://via.placeholder.com/300x300/5856D6/FFFFFF?text=Jeans',
    code: 'JEA001',
    stock: 75,
    category: 'clothing',
    status: true
  },
  {
    title: 'El Quijote',
    description: 'Obra maestra de Miguel de Cervantes, edición especial con ilustraciones',
    price: 24.99,
    thumbnail: 'https://via.placeholder.com/300x300/FF9500/FFFFFF?text=El+Quijote',
    code: 'BOOK001',
    stock: 30,
    category: 'books',
    status: true
  },
  {
    title: 'Cien Años de Soledad',
    description: 'Novela de Gabriel García Márquez, una de las obras más importantes de la literatura latinoamericana',
    price: 18.99,
    thumbnail: 'https://via.placeholder.com/300x300/FF2D92/FFFFFF?text=Cien+Años',
    code: 'BOOK002',
    stock: 0,
    category: 'books',
    status: false
  },
  {
    title: 'Sofá 3 Plazas',
    description: 'Sofá moderno y cómodo, perfecto para la sala de estar',
    price: 599.99,
    thumbnail: 'https://via.placeholder.com/300x300/8E8E93/FFFFFF?text=Sofá',
    code: 'SOFA001',
    stock: 10,
    category: 'home',
    status: true
  },
  {
    title: 'Mesa de Centro',
    description: 'Mesa de centro de madera maciza con diseño minimalista',
    price: 199.99,
    thumbnail: 'https://via.placeholder.com/300x300/32D74B/FFFFFF?text=Mesa',
    code: 'MESA001',
    stock: 15,
    category: 'home',
    status: true
  },
  {
    title: 'AirPods Pro',
    description: 'Auriculares inalámbricos con cancelación activa de ruido',
    price: 249.99,
    thumbnail: 'https://via.placeholder.com/300x300/007AFF/FFFFFF?text=AirPods',
    code: 'AIRPODS',
    stock: 40,
    category: 'electronics',
    status: true
  },
  {
    title: 'Zapatillas Deportivas',
    description: 'Zapatillas cómodas para correr y hacer ejercicio',
    price: 89.99,
    thumbnail: 'https://via.placeholder.com/300x300/FF3B30/FFFFFF?text=Zapatillas',
    code: 'ZAP001',
    stock: 60,
    category: 'clothing',
    status: true
  }
];

async function seedDatabase() {
  try {
    // Conectar a MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Conectado a MongoDB');

    // Limpiar colecciones existentes
    await Product.deleteMany({});
    await Cart.deleteMany({});
    console.log('🧹 Colecciones limpiadas');

    // Insertar productos de ejemplo
    const products = await Product.insertMany(sampleProducts);
    console.log(`📦 ${products.length} productos insertados`);

    // Crear algunos carritos de ejemplo
    const cart1 = new Cart({
      products: [
        { product: products[0]._id, quantity: 1 },
        { product: products[2]._id, quantity: 2 }
      ]
    });

    const cart2 = new Cart({
      products: [
        { product: products[1]._id, quantity: 1 },
        { product: products[3]._id, quantity: 1 },
        { product: products[4]._id, quantity: 3 }
      ]
    });

    await cart1.save();
    await cart2.save();
    console.log('🛒 2 carritos de ejemplo creados');

    console.log('🎉 Base de datos sembrada exitosamente');
    console.log('\n📊 Resumen:');
    console.log(`- Productos: ${products.length}`);
    console.log(`- Carritos: 2`);
    console.log('\n🔗 URLs útiles:');
    console.log('- http://localhost:8080 (Página principal)');
    console.log('- http://localhost:8080/products (Lista de productos)');
    console.log('- http://localhost:8080/carts (Lista de carritos)');
    console.log('- http://localhost:8080/api/products (API de productos)');
    console.log('- http://localhost:8080/api/carts (API de carritos)');

  } catch (error) {
    console.error('❌ Error sembrando la base de datos:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Desconectado de MongoDB');
    process.exit(0);
  }
}

// Ejecutar solo si se llama directamente
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
