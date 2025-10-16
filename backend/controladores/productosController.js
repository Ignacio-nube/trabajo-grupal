// Controlador de Productos
const db = require('../config/db');

// ========== OBTENER TODOS LOS PRODUCTOS ==========
// GET /api/productos
const obtenerProductos = async (req, res) => {
  try {
    const [productos] = await db.query(
      'SELECT * FROM productos ORDER BY nombre'
    );
    
    res.json(productos);
  } catch (error) {
    console.error('Error al obtener productos:', error);
    res.status(500).json({ error: 'Error al obtener productos' });
  }
};

// ========== OBTENER UN PRODUCTO POR ID ==========
// GET /api/productos/:id
const obtenerProductoPorId = async (req, res) => {
  try {
    const { id } = req.params;
    
    const [productos] = await db.query(
      'SELECT * FROM productos WHERE id = ?',
      [id]
    );

    if (productos.length === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    res.json(productos[0]);
  } catch (error) {
    console.error('Error al obtener producto:', error);
    res.status(500).json({ error: 'Error al obtener producto' });
  }
};

// ========== CREAR NUEVO PRODUCTO ==========
// POST /api/productos
const crearProducto = async (req, res) => {
  try {
    const { nombre, descripcion, precio, stock } = req.body;

    // Validaciones
    if (!nombre || precio === undefined || stock === undefined) {
      return res.status(400).json({ 
        error: 'Nombre, precio y stock son requeridos' 
      });
    }

    // Validar que precio y stock sean números positivos
    if (precio < 0 || stock < 0) {
      return res.status(400).json({ 
        error: 'Precio y stock deben ser números positivos' 
      });
    }

    // Insertar producto
    const [resultado] = await db.query(
      'INSERT INTO productos (nombre, descripcion, precio, stock) VALUES (?, ?, ?, ?)',
      [nombre, descripcion || '', precio, stock]
    );

    res.status(201).json({
      mensaje: 'Producto creado exitosamente',
      id: resultado.insertId
    });

  } catch (error) {
    console.error('Error al crear producto:', error);
    res.status(500).json({ error: 'Error al crear producto' });
  }
};

// ========== ACTUALIZAR PRODUCTO ==========
// PUT /api/productos/:id
const actualizarProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion, precio, stock } = req.body;

    // Verificar que el producto existe
    const [productoExistente] = await db.query(
      'SELECT id FROM productos WHERE id = ?',
      [id]
    );

    if (productoExistente.length === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    // Actualizar producto
    await db.query(
      'UPDATE productos SET nombre = ?, descripcion = ?, precio = ?, stock = ? WHERE id = ?',
      [nombre, descripcion, precio, stock, id]
    );

    res.json({ mensaje: 'Producto actualizado exitosamente' });

  } catch (error) {
    console.error('Error al actualizar producto:', error);
    res.status(500).json({ error: 'Error al actualizar producto' });
  }
};

// ========== ELIMINAR PRODUCTO ==========
// DELETE /api/productos/:id
const eliminarProducto = async (req, res) => {
  try {
    const { id } = req.params;

    const [resultado] = await db.query(
      'DELETE FROM productos WHERE id = ?',
      [id]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    res.json({ mensaje: 'Producto eliminado exitosamente' });

  } catch (error) {
    console.error('Error al eliminar producto:', error);
    res.status(500).json({ error: 'Error al eliminar producto' });
  }
};

module.exports = {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto
};
