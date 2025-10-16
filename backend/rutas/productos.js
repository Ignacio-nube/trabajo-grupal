// Rutas de Productos
const express = require('express');
const router = express.Router();
const {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto
} = require('../controladores/productosController');

// GET /api/productos - Obtener todos los productos
router.get('/', obtenerProductos);

// GET /api/productos/:id - Obtener un producto por ID
router.get('/:id', obtenerProductoPorId);

// POST /api/productos - Crear nuevo producto
router.post('/', crearProducto);

// PUT /api/productos/:id - Actualizar producto
router.put('/:id', actualizarProducto);

// DELETE /api/productos/:id - Eliminar producto
router.delete('/:id', eliminarProducto);

module.exports = router;
