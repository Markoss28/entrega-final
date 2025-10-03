const express = require('express');
const router = express.Router();
const Cart = require('../../models/Cart');
const Product = require('../../models/Product');

// GET /api/carts/:cid - Obtener un carrito específico con productos completos
router.get('/:cid', async (req, res) => {
  try {
    const { cid } = req.params;
    
    const cart = await Cart.findById(cid).populate('products.product');
    
    if (!cart) {
      return res.status(404).json({
        status: 'error',
        message: 'Carrito no encontrado'
      });
    }

    res.json({
      status: 'success',
      payload: cart
    });

  } catch (error) {
    console.error('Error obteniendo carrito:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error interno del servidor'
    });
  }
});

// POST /api/carts - Crear un nuevo carrito
router.post('/', async (req, res) => {
  try {
    const cart = new Cart();
    await cart.save();

    res.status(201).json({
      status: 'success',
      payload: cart
    });

  } catch (error) {
    console.error('Error creando carrito:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error interno del servidor'
    });
  }
});

// POST /api/carts/:cid/products/:pid - Agregar producto al carrito
router.post('/:cid/products/:pid', async (req, res) => {
  try {
    const { cid, pid } = req.params;
    const { quantity = 1 } = req.body;

    // Verificar que el producto existe
    const product = await Product.findById(pid);
    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Producto no encontrado'
      });
    }

    // Verificar que el carrito existe
    const cart = await Cart.findById(cid);
    if (!cart) {
      return res.status(404).json({
        status: 'error',
        message: 'Carrito no encontrado'
      });
    }

    // Verificar stock disponible
    if (product.stock < quantity) {
      return res.status(400).json({
        status: 'error',
        message: 'Stock insuficiente'
      });
    }

    // Buscar si el producto ya está en el carrito
    const existingProductIndex = cart.products.findIndex(
      item => item.product.toString() === pid
    );

    if (existingProductIndex >= 0) {
      // Si el producto ya existe, actualizar la cantidad
      cart.products[existingProductIndex].quantity += quantity;
    } else {
      // Si no existe, agregarlo al carrito
      cart.products.push({
        product: pid,
        quantity: quantity
      });
    }

    await cart.save();

    res.json({
      status: 'success',
      payload: cart
    });

  } catch (error) {
    console.error('Error agregando producto al carrito:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error interno del servidor'
    });
  }
});

// PUT /api/carts/:cid - Actualizar todos los productos del carrito
router.put('/:cid', async (req, res) => {
  try {
    const { cid } = req.params;
    const { products } = req.body;

    if (!Array.isArray(products)) {
      return res.status(400).json({
        status: 'error',
        message: 'El campo products debe ser un array'
      });
    }

    // Verificar que el carrito existe
    const cart = await Cart.findById(cid);
    if (!cart) {
      return res.status(404).json({
        status: 'error',
        message: 'Carrito no encontrado'
      });
    }

    // Validar que todos los productos existen
    for (const item of products) {
      if (!item.product || !item.quantity) {
        return res.status(400).json({
          status: 'error',
          message: 'Cada producto debe tener product y quantity'
        });
      }

      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(404).json({
          status: 'error',
          message: `Producto con ID ${item.product} no encontrado`
        });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          status: 'error',
          message: `Stock insuficiente para el producto ${product.title}`
        });
      }
    }

    // Actualizar el carrito
    cart.products = products;
    await cart.save();

    res.json({
      status: 'success',
      payload: cart
    });

  } catch (error) {
    console.error('Error actualizando carrito:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error interno del servidor'
    });
  }
});

// PUT /api/carts/:cid/products/:pid - Actualizar cantidad de un producto específico
router.put('/:cid/products/:pid', async (req, res) => {
  try {
    const { cid, pid } = req.params;
    const { quantity } = req.body;

    if (!quantity || quantity <= 0) {
      return res.status(400).json({
        status: 'error',
        message: 'La cantidad debe ser un número positivo'
      });
    }

    // Verificar que el producto existe
    const product = await Product.findById(pid);
    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Producto no encontrado'
      });
    }

    // Verificar que el carrito existe
    const cart = await Cart.findById(cid);
    if (!cart) {
      return res.status(404).json({
        status: 'error',
        message: 'Carrito no encontrado'
      });
    }

    // Verificar stock disponible
    if (product.stock < quantity) {
      return res.status(400).json({
        status: 'error',
        message: 'Stock insuficiente'
      });
    }

    // Buscar el producto en el carrito
    const productIndex = cart.products.findIndex(
      item => item.product.toString() === pid
    );

    if (productIndex === -1) {
      return res.status(404).json({
        status: 'error',
        message: 'Producto no encontrado en el carrito'
      });
    }

    // Actualizar la cantidad
    cart.products[productIndex].quantity = quantity;
    await cart.save();

    res.json({
      status: 'success',
      payload: cart
    });

  } catch (error) {
    console.error('Error actualizando cantidad del producto:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error interno del servidor'
    });
  }
});

// DELETE /api/carts/:cid/products/:pid - Eliminar un producto del carrito
router.delete('/:cid/products/:pid', async (req, res) => {
  try {
    const { cid, pid } = req.params;

    // Verificar que el carrito existe
    const cart = await Cart.findById(cid);
    if (!cart) {
      return res.status(404).json({
        status: 'error',
        message: 'Carrito no encontrado'
      });
    }

    // Buscar y eliminar el producto del carrito
    const productIndex = cart.products.findIndex(
      item => item.product.toString() === pid
    );

    if (productIndex === -1) {
      return res.status(404).json({
        status: 'error',
        message: 'Producto no encontrado en el carrito'
      });
    }

    cart.products.splice(productIndex, 1);
    await cart.save();

    res.json({
      status: 'success',
      payload: cart
    });

  } catch (error) {
    console.error('Error eliminando producto del carrito:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error interno del servidor'
    });
  }
});

// DELETE /api/carts/:cid - Eliminar todos los productos del carrito
router.delete('/:cid', async (req, res) => {
  try {
    const { cid } = req.params;

    // Verificar que el carrito existe
    const cart = await Cart.findById(cid);
    if (!cart) {
      return res.status(404).json({
        status: 'error',
        message: 'Carrito no encontrado'
      });
    }

    // Vaciar el carrito
    cart.products = [];
    await cart.save();

    res.json({
      status: 'success',
      payload: cart
    });

  } catch (error) {
    console.error('Error vaciando carrito:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error interno del servidor'
    });
  }
});

module.exports = router;
