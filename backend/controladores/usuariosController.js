// Controlador de Usuarios
const db = require('../config/db');

// ========== LOGIN BÁSICO ==========
// POST /api/usuarios/login
const login = async (req, res) => {
  try {
    const { usuario, password } = req.body;

    // Validar que vengan los datos
    if (!usuario || !password) {
      return res.status(400).json({ 
        error: 'Usuario y contraseña son requeridos' 
      });
    }

    // Buscar usuario en la base de datos
    const [usuarios] = await db.query(
      'SELECT id, nombre, usuario, rol FROM usuarios WHERE usuario = ? AND password = ?',
      [usuario, password]
    );

    // Verificar si existe el usuario
    if (usuarios.length === 0) {
      return res.status(401).json({ 
        error: 'Usuario o contraseña incorrectos' 
      });
    }

    // Login exitoso - devolver datos del usuario
    res.json({
      mensaje: 'Login exitoso',
      usuario: usuarios[0]
    });

  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
};

// ========== OBTENER TODOS LOS USUARIOS ==========
// GET /api/usuarios
const obtenerUsuarios = async (req, res) => {
  try {
    const [usuarios] = await db.query(
      'SELECT id, nombre, usuario, rol FROM usuarios'
    );
    
    res.json(usuarios);
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    res.status(500).json({ error: 'Error al obtener usuarios' });
  }
};

// ========== CREAR NUEVO USUARIO ==========
// POST /api/usuarios
const crearUsuario = async (req, res) => {
  try {
    const { nombre, usuario, password, rol } = req.body;

    // Validaciones
    if (!nombre || !usuario || !password) {
      return res.status(400).json({ 
        error: 'Nombre, usuario y contraseña son requeridos' 
      });
    }

    // Insertar nuevo usuario
    const [resultado] = await db.query(
      'INSERT INTO usuarios (nombre, usuario, password, rol) VALUES (?, ?, ?, ?)',
      [nombre, usuario, password, rol || 'vendedor']
    );

    res.status(201).json({
      mensaje: 'Usuario creado exitosamente',
      id: resultado.insertId
    });

  } catch (error) {
    // Error de usuario duplicado
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ 
        error: 'El nombre de usuario ya existe' 
      });
    }
    
    console.error('Error al crear usuario:', error);
    res.status(500).json({ error: 'Error al crear usuario' });
  }
};

module.exports = {
  login,
  obtenerUsuarios,
  crearUsuario
};
