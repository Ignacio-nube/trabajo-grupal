// Rutas de Ventas
const express = require('express');
const router = express.Router();
const {
  obtenerVentas,
  obtenerDetalleVenta,
  crearVenta
} = require('../controladores/ventasController');

// GET /api/ventas - Obtener todas las ventas
router.get('/', obtenerVentas);

// GET /api/ventas/:id - Obtener detalle de una venta
router.get('/:id', obtenerDetalleVenta);

// POST /api/ventas - Crear nueva venta
router.post('/', crearVenta);

module.exports = router;
