// Rutas de Usuarios
const express = require('express');
const router = express.Router();
const {
  login,
  obtenerUsuarios,
  crearUsuario
} = require('../controladores/usuariosController');

// POST /api/usuarios/login - Iniciar sesión
router.post('/login', login);

// GET /api/usuarios - Obtener todos los usuarios
router.get('/', obtenerUsuarios);

// POST /api/usuarios - Crear nuevo usuario
router.post('/', crearUsuario);

module.exports = router;
