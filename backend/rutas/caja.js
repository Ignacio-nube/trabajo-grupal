// Rutas de Caja
const express = require('express');
const router = express.Router();
const {
  obtenerEstadoCaja,
  aperturaCaja,
  cierreCaja,
  obtenerMovimientos,
  registrarMovimiento
} = require('../controladores/cajaController');

// GET /api/caja/estado - Obtener estado de caja actual
router.get('/estado', obtenerEstadoCaja);

// POST /api/caja/apertura - Abrir caja
router.post('/apertura', aperturaCaja);

// POST /api/caja/cierre - Cerrar caja
router.post('/cierre', cierreCaja);

// GET /api/caja/movimientos - Obtener movimientos de caja
router.get('/movimientos', obtenerMovimientos);

// POST /api/caja/movimientos - Registrar movimiento de caja
router.post('/movimientos', registrarMovimiento);

module.exports = router;
