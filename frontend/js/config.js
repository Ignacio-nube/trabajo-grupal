// ========== CONFIGURACIÓN GLOBAL ==========
// URL base de la API
export const API_URL = 'http://localhost:3000/api';

// Variables globales compartidas
export let usuarioActual = null;
export let cajaActual = null;

// Funciones para actualizar el estado global
export function setUsuarioActual(usuario) {
  usuarioActual = usuario;
}

export function setCajaActual(caja) {
  cajaActual = caja;
}

// ========== FUNCIONES AUXILIARES ==========

// Mostrar mensajes en cualquier parte de la aplicación
export function mostrarMensaje(mensaje, tipo = 'info') {
  // Buscar el contenedor de mensajes en el login
  const mensajeDiv = document.getElementById('mensajeLogin');
  
  if (mensajeDiv) {
    mensajeDiv.textContent = mensaje;
    mensajeDiv.className = tipo === 'error' ? 'mensaje-error' : 'mensaje-exito';
    mensajeDiv.classList.remove('oculto');
    
    setTimeout(() => {
      mensajeDiv.classList.add('oculto');
    }, 4000);
  } else {
    // Crear notificación flotante si no está en el login
    crearNotificacionFlotante(mensaje, tipo);
  }
}

// Crear notificación flotante tipo toast
function crearNotificacionFlotante(mensaje, tipo) {
  const notificacion = document.createElement('div');
  notificacion.className = `notificacion-flotante notificacion-${tipo}`;
  notificacion.textContent = mensaje;
  
  document.body.appendChild(notificacion);
  
  setTimeout(() => notificacion.classList.add('visible'), 100);
  setTimeout(() => {
    notificacion.classList.remove('visible');
    setTimeout(() => notificacion.remove(), 300);
  }, 4000);
}

// Formatear fecha en formato dd/mm/yyyy hh:mm
export function formatearFecha(fecha) {
  const f = new Date(fecha);
  const dia = String(f.getDate()).padStart(2, '0');
  const mes = String(f.getMonth() + 1).padStart(2, '0');
  const anio = f.getFullYear();
  const horas = String(f.getHours()).padStart(2, '0');
  const minutos = String(f.getMinutes()).padStart(2, '0');
  
  return `${dia}/${mes}/${anio} ${horas}:${minutos}`;
}

// Capitalizar primera letra de un string
export function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Formatear número como moneda
export function formatearMoneda(numero) {
  return `$${parseFloat(numero).toFixed(2)}`;
}

// Realizar petición fetch con manejo de errores
export async function fetchAPI(url, options = {}) {
  try {
    const respuesta = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      }
    });

    const datos = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(datos.error || 'Error en la petición');
    }

    return { ok: true, datos };
  } catch (error) {
    console.error('Error en petición:', error);
    return { ok: false, error: error.message };
  }
}
