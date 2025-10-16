// Controlador de Ventas
const db = require('../config/db');

// ========== OBTENER TODAS LAS VENTAS ==========
// GET /api/ventas
const obtenerVentas = async (req, res) => {
  try {
    // Obtener ventas con información del usuario
    const [ventas] = await db.query(`
      SELECT 
        v.id,
        v.fecha,
        v.total,
        v.usuario_id,
        u.nombre as nombre_usuario
      FROM ventas v
      LEFT JOIN usuarios u ON v.usuario_id = u.id
      ORDER BY v.fecha DESC
    `);
    
    res.json(ventas);
  } catch (error) {
    console.error('Error al obtener ventas:', error);
    res.status(500).json({ error: 'Error al obtener ventas' });
  }
};

// ========== OBTENER DETALLE DE UNA VENTA ==========
// GET /api/ventas/:id
const obtenerDetalleVenta = async (req, res) => {
  try {
    const { id } = req.params;

    // Obtener información de la venta
    const [ventas] = await db.query(`
      SELECT 
        v.id,
        v.fecha,
        v.total,
        v.usuario_id,
        u.nombre as nombre_usuario
      FROM ventas v
      LEFT JOIN usuarios u ON v.usuario_id = u.id
      WHERE v.id = ?
    `, [id]);

    if (ventas.length === 0) {
      return res.status(404).json({ error: 'Venta no encontrada' });
    }

    // Obtener detalle de productos vendidos
    const [detalle] = await db.query(`
      SELECT 
        dv.id,
        dv.cantidad,
        dv.precio_unitario,
        dv.cantidad * dv.precio_unitario as subtotal,
        p.nombre as nombre_producto
      FROM detalle_venta dv
      LEFT JOIN productos p ON dv.producto_id = p.id
      WHERE dv.venta_id = ?
    `, [id]);

    // Combinar la información
    const venta = {
      ...ventas[0],
      productos: detalle
    };

    res.json(venta);
  } catch (error) {
    console.error('Error al obtener detalle de venta:', error);
    res.status(500).json({ error: 'Error al obtener detalle de venta' });
  }
};

// ========== CREAR NUEVA VENTA ==========
// POST /api/ventas
const crearVenta = async (req, res) => {
  // Iniciar transacción para asegurar integridad de datos
  const conexion = await db.getConnection();
  
  try {
    await conexion.beginTransaction();

    const { usuario_id, productos } = req.body;

    // Validaciones
    if (!usuario_id || !productos || productos.length === 0) {
      await conexion.rollback();
      return res.status(400).json({ 
        error: 'Usuario y productos son requeridos' 
      });
    }

    // Calcular total y verificar stock
    let total = 0;
    for (const item of productos) {
      // Verificar que el producto existe y tiene stock suficiente
      const [producto] = await conexion.query(
        'SELECT precio, stock FROM productos WHERE id = ?',
        [item.producto_id]
      );

      if (producto.length === 0) {
        await conexion.rollback();
        return res.status(400).json({ 
          error: `Producto con id ${item.producto_id} no encontrado` 
        });
      }

      if (producto[0].stock < item.cantidad) {
        await conexion.rollback();
        return res.status(400).json({ 
          error: `Stock insuficiente para producto id ${item.producto_id}` 
        });
      }

      total += producto[0].precio * item.cantidad;
    }

    // Insertar venta
    const [resultadoVenta] = await conexion.query(
      'INSERT INTO ventas (total, usuario_id) VALUES (?, ?)',
      [total, usuario_id]
    );

    const venta_id = resultadoVenta.insertId;

    // Insertar detalle de venta y actualizar stock
    for (const item of productos) {
      // Obtener precio actual del producto
      const [producto] = await conexion.query(
        'SELECT precio FROM productos WHERE id = ?',
        [item.producto_id]
      );

      // Insertar detalle
      await conexion.query(
        'INSERT INTO detalle_venta (venta_id, producto_id, cantidad, precio_unitario) VALUES (?, ?, ?, ?)',
        [venta_id, item.producto_id, item.cantidad, producto[0].precio]
      );

      // Actualizar stock
      await conexion.query(
        'UPDATE productos SET stock = stock - ? WHERE id = ?',
        [item.cantidad, item.producto_id]
      );
    }

    // Confirmar transacción
    await conexion.commit();

    res.status(201).json({
      mensaje: 'Venta registrada exitosamente',
      venta_id,
      total
    });

  } catch (error) {
    // Revertir cambios en caso de error
    await conexion.rollback();
    console.error('Error al crear venta:', error);
    res.status(500).json({ error: 'Error al crear venta' });
  } finally {
    // Liberar conexión
    conexion.release();
  }
};

module.exports = {
  obtenerVentas,
  obtenerDetalleVenta,
  crearVenta
};
