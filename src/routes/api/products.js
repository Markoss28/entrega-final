const express = require('express');
const router = express.Router();
const Product = require('../../models/Product');

// GET /api/products - Obtener productos con filtros, paginación y ordenamiento
router.get('/', async (req, res) => {
  try {
    const { limit = 10, page = 1, sort, query } = req.query;
    
    // Validar parámetros
    const limitNum = parseInt(limit);
    const pageNum = parseInt(page);
    
    if (limitNum <= 0 || pageNum <= 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Los parámetros limit y page deben ser números positivos'
      });
    }

    // Construir filtro de búsqueda
    let filter = {};
    if (query) {
      // Buscar por categoría o disponibilidad
      if (query === 'available' || query === 'disponible') {
        filter.status = true;
        filter.stock = { $gt: 0 };
      } else if (query === 'unavailable' || query === 'no-disponible') {
        filter.$or = [
          { status: false },
          { stock: { $lte: 0 } }
        ];
      } else {
        // Buscar por categoría
        filter.category = { $regex: query, $options: 'i' };
      }
    }

    // Construir opciones de ordenamiento
    let sortOptions = {};
    if (sort === 'asc') {
      sortOptions.price = 1;
    } else if (sort === 'desc') {
      sortOptions.price = -1;
    }

    // Calcular skip para paginación
    const skip = (pageNum - 1) * limitNum;

    // Ejecutar consulta con paginación
    const products = await Product.find(filter)
      .sort(sortOptions)
      .skip(skip)
      .limit(limitNum);

    // Contar total de documentos para calcular páginas
    const totalDocs = await Product.countDocuments(filter);
    const totalPages = Math.ceil(totalDocs / limitNum);

    // Calcular información de paginación
    const hasPrevPage = pageNum > 1;
    const hasNextPage = pageNum < totalPages;
    const prevPage = hasPrevPage ? pageNum - 1 : null;
    const nextPage = hasNextPage ? pageNum + 1 : null;

    // Construir links de paginación
    const baseUrl = `${req.protocol}://${req.get('host')}${req.baseUrl}`;
    const queryParams = new URLSearchParams();
    
    if (limit !== '10') queryParams.append('limit', limit);
    if (query) queryParams.append('query', query);
    if (sort) queryParams.append('sort', sort);
    
    const queryString = queryParams.toString();
    const linkBase = queryString ? `${baseUrl}?${queryString}&page=` : `${baseUrl}?page=`;
    
    const prevLink = hasPrevPage ? `${linkBase}${prevPage}` : null;
    const nextLink = hasNextPage ? `${linkBase}${nextPage}` : null;

    res.json({
      status: 'success',
      payload: products,
      totalPages,
      prevPage,
      nextPage,
      page: pageNum,
      hasPrevPage,
      hasNextPage,
      prevLink,
      nextLink
    });

  } catch (error) {
    console.error('Error obteniendo productos:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error interno del servidor'
    });
  }
});

// GET /api/products/:pid - Obtener un producto específico
router.get('/:pid', async (req, res) => {
  try {
    const { pid } = req.params;
    
    const product = await Product.findById(pid);
    
    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Producto no encontrado'
      });
    }

    res.json({
      status: 'success',
      payload: product
    });

  } catch (error) {
    console.error('Error obteniendo producto:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error interno del servidor'
    });
  }
});

// POST /api/products - Crear un nuevo producto
router.post('/', async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();

    res.status(201).json({
      status: 'success',
      payload: product
    });

  } catch (error) {
    console.error('Error creando producto:', error);
    
    if (error.code === 11000) {
      return res.status(400).json({
        status: 'error',
        message: 'El código del producto ya existe'
      });
    }

    res.status(500).json({
      status: 'error',
      message: 'Error interno del servidor'
    });
  }
});

// PUT /api/products/:pid - Actualizar un producto
router.put('/:pid', async (req, res) => {
  try {
    const { pid } = req.params;
    
    const product = await Product.findByIdAndUpdate(
      pid,
      req.body,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Producto no encontrado'
      });
    }

    res.json({
      status: 'success',
      payload: product
    });

  } catch (error) {
    console.error('Error actualizando producto:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error interno del servidor'
    });
  }
});

// DELETE /api/products/:pid - Eliminar un producto
router.delete('/:pid', async (req, res) => {
  try {
    const { pid } = req.params;
    
    const product = await Product.findByIdAndDelete(pid);

    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Producto no encontrado'
      });
    }

    res.json({
      status: 'success',
      message: 'Producto eliminado correctamente'
    });

  } catch (error) {
    console.error('Error eliminando producto:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error interno del servidor'
    });
  }
});

module.exports = router;
