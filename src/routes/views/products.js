const express = require('express');
const router = express.Router();
const Product = require('../../models/Product');

// GET /products - Vista de productos con filtros y paginación
router.get('/', async (req, res) => {
  try {
    const { limit = 10, page = 1, sort, query } = req.query;
    
    // Validar parámetros
    const limitNum = parseInt(limit);
    const pageNum = parseInt(page);
    
    if (limitNum <= 0 || pageNum <= 0) {
      return res.status(400).render('error', {
        title: 'Error',
        message: 'Los parámetros limit y page deben ser números positivos'
      });
    }

    // Construir filtro de búsqueda
    let filter = {};
    if (query) {
      if (query === 'available' || query === 'disponible') {
        filter.status = true;
        filter.stock = { $gt: 0 };
      } else if (query === 'unavailable' || query === 'no-disponible') {
        filter.$or = [
          { status: false },
          { stock: { $lte: 0 } }
        ];
      } else {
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

    // Generar páginas para la paginación
    const pages = [];
    const startPage = Math.max(1, pageNum - 2);
    const endPage = Math.min(totalPages, pageNum + 2);

    for (let i = startPage; i <= endPage; i++) {
      pages.push({
        page: i,
        link: `${linkBase}${i}`,
        active: i === pageNum
      });
    }

    res.render('products', {
      title: 'Productos',
      products,
      pagination: {
        totalPages,
        prevPage,
        nextPage,
        page: pageNum,
        hasPrevPage,
        hasNextPage,
        prevLink,
        nextLink,
        pages
      },
      query,
      sort,
      limit
    });

  } catch (error) {
    console.error('Error obteniendo productos:', error);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Error interno del servidor'
    });
  }
});

// GET /products/:pid - Vista de detalle de producto
router.get('/:pid', async (req, res) => {
  try {
    const { pid } = req.params;
    
    const product = await Product.findById(pid);
    
    if (!product) {
      return res.status(404).render('error', {
        title: 'Producto no encontrado',
        message: 'El producto solicitado no existe'
      });
    }

    res.render('product-detail', {
      title: product.title,
      product
    });

  } catch (error) {
    console.error('Error obteniendo producto:', error);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Error interno del servidor'
    });
  }
});

module.exports = router;
