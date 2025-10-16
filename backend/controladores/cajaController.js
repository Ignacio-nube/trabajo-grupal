// Controlador de Caja
const db = require('../config/db');

// ========== OBTENER ESTADO DE CAJA ACTUAL ==========
// GET /api/caja/estado
const obtenerEstadoCaja = async (req, res) => {
  try {
    // Buscar la caja abierta del día
    const [cajas] = await db.query(`
      SELECT 
        c.id,
        c.fecha,
        c.apertura,
        c.cierre,
        c.usuario_id,
        u.nombre as nombre_usuario
      FROM caja c
      LEFT JOIN usuarios u ON c.usuario_id = u.id
      WHERE c.fecha = CURDATE() AND c.cierre IS NULL
      ORDER BY c.id DESC
      LIMIT 1
    `);

    if (cajas.length === 0) {
      return res.json({ 
        abierta: false,
        mensaje: 'No hay caja abierta para el día de hoy'
      });
    }

    res.json({
      abierta: true,
      caja: cajas[0]
    });

  } catch (error) {
    console.error('Error al obtener estado de caja:', error);
    res.status(500).json({ error: 'Error al obtener estado de caja' });
  }
};

// ========== APERTURA DE CAJA ==========
// POST /api/caja/apertura
const aperturaCaja = async (req, res) => {
  try {
    const { usuario_id, apertura } = req.body;

    // Validaciones
    if (!usuario_id || apertura === undefined) {
      return res.status(400).json({ 
        error: 'Usuario y monto de apertura son requeridos' 
      });
    }

    if (apertura < 0) {
      return res.status(400).json({ 
        error: 'El monto de apertura debe ser positivo' 
      });
    }

    // Verificar que no haya una caja abierta
    const [cajaAbierta] = await db.query(
      'SELECT id FROM caja WHERE fecha = CURDATE() AND cierre IS NULL'
    );

    if (cajaAbierta.length > 0) {
      return res.status(400).json({ 
        error: 'Ya existe una caja abierta para el día de hoy' 
      });
    }

    // Crear nueva caja
    const [resultado] = await db.query(
      'INSERT INTO caja (fecha, apertura, usuario_id) VALUES (CURDATE(), ?, ?)',
      [apertura, usuario_id]
    );

    res.status(201).json({
      mensaje: 'Caja abierta exitosamente',
      caja_id: resultado.insertId
    });

  } catch (error) {
    console.error('Error en apertura de caja:', error);
    res.status(500).json({ error: 'Error en apertura de caja' });
  }
};

// ========== CIERRE DE CAJA ==========
// POST /api/caja/cierre
const cierreCaja = async (req, res) => {
  try {
    const { caja_id, cierre } = req.body;

    // Validaciones
    if (!caja_id || cierre === undefined) {
      return res.status(400).json({ 
        error: 'ID de caja y monto de cierre son requeridos' 
      });
    }

    // Verificar que la caja existe y está abierta
    const [caja] = await db.query(
      'SELECT id, cierre FROM caja WHERE id = ?',
      [caja_id]
    );

    if (caja.length === 0) {
      return res.status(404).json({ error: 'Caja no encontrada' });
    }

    if (caja[0].cierre !== null) {
      return res.status(400).json({ error: 'Esta caja ya está cerrada' });
    }

    // Actualizar con el monto de cierre
    await db.query(
      'UPDATE caja SET cierre = ? WHERE id = ?',
      [cierre, caja_id]
    );

    res.json({ mensaje: 'Caja cerrada exitosamente' });

  } catch (error) {
    console.error('Error en cierre de caja:', error);
    res.status(500).json({ error: 'Error en cierre de caja' });
  }
};

// ========== OBTENER MOVIMIENTOS DE CAJA ==========
// GET /api/caja/movimientos
const obtenerMovimientos = async (req, res) => {
  try {
    const { caja_id } = req.query;

    let query = `
      SELECT 
        mc.id,
        mc.descripcion,
        mc.monto,
        mc.tipo,
        mc.fecha,
        mc.caja_id
      FROM movimientos_caja mc
    `;

    let parametros = [];

    // Filtrar por caja si se proporciona
    if (caja_id) {
      query += ' WHERE mc.caja_id = ?';
      parametros.push(caja_id);
    }

    query += ' ORDER BY mc.fecha DESC';

    const [movimientos] = await db.query(query, parametros);
    
    res.json(movimientos);
  } catch (error) {
    console.error('Error al obtener movimientos:', error);
    res.status(500).json({ error: 'Error al obtener movimientos' });
  }
};

// ========== REGISTRAR MOVIMIENTO DE CAJA ==========
// POST /api/caja/movimientos
const registrarMovimiento = async (req, res) => {
  try {
    const { caja_id, descripcion, monto, tipo } = req.body;

    // Validaciones
    if (!caja_id || !descripcion || monto === undefined || !tipo) {
      return res.status(400).json({ 
        error: 'Todos los campos son requeridos' 
      });
    }

    if (!['entrada', 'salida'].includes(tipo)) {
      return res.status(400).json({ 
        error: 'El tipo debe ser "entrada" o "salida"' 
      });
    }

    // Verificar que la caja existe
    const [caja] = await db.query(
      'SELECT id FROM caja WHERE id = ?',
      [caja_id]
    );

    if (caja.length === 0) {
      return res.status(404).json({ error: 'Caja no encontrada' });
    }

    // Insertar movimiento
    const [resultado] = await db.query(
      'INSERT INTO movimientos_caja (caja_id, descripcion, monto, tipo) VALUES (?, ?, ?, ?)',
      [caja_id, descripcion, monto, tipo]
    );

    res.status(201).json({
      mensaje: 'Movimiento registrado exitosamente',
      id: resultado.insertId
    });

  } catch (error) {
    console.error('Error al registrar movimiento:', error);
    res.status(500).json({ error: 'Error al registrar movimiento' });
  }
};

module.exports = {
  obtenerEstadoCaja,
  aperturaCaja,
  cierreCaja,
  obtenerMovimientos,
  registrarMovimiento
};
