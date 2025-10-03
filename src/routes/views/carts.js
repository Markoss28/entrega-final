const express = require('express');
const router = express.Router();
const Cart = require('../../models/Cart');

// GET /carts - Lista de carritos (vista administrativa)
router.get('/', async (req, res) => {
  try {
    const carts = await Cart.find().populate('products.product');
    
    res.render('carts-list', {
      title: 'Carritos',
      carts
    });

  } catch (error) {
    console.error('Error obteniendo carritos:', error);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Error interno del servidor'
    });
  }
});

// GET /carts/:cid - Vista de un carrito específico
router.get('/:cid', async (req, res) => {
  try {
    const { cid } = req.params;
    
    const cart = await Cart.findById(cid).populate('products.product');
    
    if (!cart) {
      return res.status(404).render('error', {
        title: 'Carrito no encontrado',
        message: 'El carrito solicitado no existe'
      });
    }

    // Calcular total del carrito
    const cartTotal = cart.products.reduce((total, item) => {
      return total + (item.product.price * item.quantity);
    }, 0);

    res.render('cart', {
      title: 'Carrito de Compras',
      cart,
      cartTotal: cartTotal.toFixed(2)
    });

  } catch (error) {
    console.error('Error obteniendo carrito:', error);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Error interno del servidor'
    });
  }
});

module.exports = router;
