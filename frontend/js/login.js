// ========== MÓDULO DE LOGIN Y AUTENTICACIÓN ==========
import { API_URL, setUsuarioActual, mostrarMensaje } from './config.js';
import { inicializarNavegacion } from './navegacion.js';
import { cargarProductos } from './productos.js';
import { cargarVentas } from './ventas.js';
import { verificarEstadoCaja } from './caja.js';
import { cargarUsuarios } from './usuarios.js';

// Inicializar eventos del login
export function inicializarLogin() {
  const formularioLogin = document.getElementById('formularioLogin');
  
  if (formularioLogin) {
    formularioLogin.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const usuario = document.getElementById('usuario').value;
      const password = document.getElementById('password').value;
      
      await realizarLogin(usuario, password);
    });
  }

  // Botón de cerrar sesión
  const botonCerrarSesion = document.getElementById('botonCerrarSesion');
  if (botonCerrarSesion) {
    botonCerrarSesion.addEventListener('click', cerrarSesion);
  }
}

// Función para realizar el login
async function realizarLogin(usuario, password) {
  try {
    const respuesta = await fetch(`${API_URL}/usuarios/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ usuario, password })
    });

    const datos = await respuesta.json();

    if (respuesta.ok) {
      // Login exitoso
      setUsuarioActual(datos.usuario);
      mostrarPantallaPrincipal(datos.usuario);
      mostrarMensaje('¡Bienvenido al sistema!', 'exito');
    } else {
      // Error en login
      mostrarMensaje(datos.error || 'Error al iniciar sesión', 'error');
    }
  } catch (error) {
    console.error('Error en login:', error);
    mostrarMensaje('Error de conexión con el servidor. Verifica que el servidor esté corriendo.', 'error');
  }
}

// Mostrar pantalla principal después del login
function mostrarPantallaPrincipal(usuario) {
  document.getElementById('pantallaLogin').classList.remove('activa');
  document.getElementById('pantallaPrincipal').classList.add('activa');
  
  // Mostrar información del usuario
  document.getElementById('nombreUsuario').textContent = usuario.nombre;
  const badgeRol = document.getElementById('rolUsuario');
  badgeRol.textContent = usuario.rol;
  badgeRol.className = `badge ${usuario.rol}`;
  
  // Inicializar navegación entre secciones
  inicializarNavegacion();
  
  // Cargar datos iniciales
  cargarProductos();
  cargarVentas();
  verificarEstadoCaja();
  cargarUsuarios();
}

// Cerrar sesión
function cerrarSesion() {
  setUsuarioActual(null);
  document.getElementById('pantallaPrincipal').classList.remove('activa');
  document.getElementById('pantallaLogin').classList.add('activa');
  document.getElementById('formularioLogin').reset();
  
  // Limpiar mensaje de login si existe
  const mensajeLogin = document.getElementById('mensajeLogin');
  if (mensajeLogin) {
    mensajeLogin.classList.add('oculto');
  }
}
