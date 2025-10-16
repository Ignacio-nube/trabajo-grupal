require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

// Importar rutas
const rutasUsuarios = require('./rutas/usuarios');
const rutasProductos = require('./rutas/productos');
const rutasVentas = require('./rutas/ventas');
const rutasCaja = require('./rutas/caja');

// Crear aplicación Express
const app = express();
const PUERTO = process.env.PORT || 3000;

// ========== MIDDLEWARES ==========

// CORS: permitir peticiones desde el frontend
app.use(cors());

// Parsear JSON en las peticiones
app.use(express.json());

// Servir archivos estáticos del frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// ========== RUTAS DE LA API ==========

app.use('/api/usuarios', rutasUsuarios);
app.use('/api/productos', rutasProductos);
app.use('/api/ventas', rutasVentas);
app.use('/api/caja', rutasCaja);

// Ruta raíz para servir el frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// ========== INICIAR SERVIDOR ==========

app.listen(PUERTO, () => {
  console.log('╔════════════════════════════════════════════╗');
  console.log('║  🚀 Servidor iniciado correctamente       ║');
  console.log(`║  📡 Puerto: ${PUERTO}                           ║`);
  console.log(`║  🌐 URL: http://localhost:${PUERTO}            ║`);
  console.log('╚════════════════════════════════════════════╝');
});
