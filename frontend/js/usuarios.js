// ========== MÓDULO DE GESTIÓN DE USUARIOS ==========
import { API_URL, mostrarMensaje } from './config.js';

// Cargar usuarios
export async function cargarUsuarios() {
  try {
    const respuesta = await fetch(`${API_URL}/usuarios`);
    const usuarios = await respuesta.json();
    
    mostrarUsuariosEnTabla(usuarios);
  } catch (error) {
    console.error('Error al cargar usuarios:', error);
    mostrarMensaje('Error al cargar usuarios', 'error');
  }
}

// Mostrar usuarios en tabla
function mostrarUsuariosEnTabla(usuarios) {
  const tbody = document.getElementById('tablaUsuarios');
  
  if (usuarios.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" class="texto-centrado">No hay usuarios registrados</td></tr>';
    return;
  }
  
  tbody.innerHTML = usuarios.map(u => `
    <tr>
      <td>${u.id}</td>
      <td>${u.nombre}</td>
      <td>${u.usuario}</td>
      <td><span class="badge ${u.rol}">${u.rol}</span></td>
    </tr>
  `).join('');
}

// Inicializar eventos de usuarios
export function inicializarUsuarios() {
  // Botón nuevo usuario
  const botonNuevo = document.getElementById('botonNuevoUsuario');
  if (botonNuevo) {
    botonNuevo.addEventListener('click', mostrarFormularioUsuario);
  }

  // Botón cancelar
  const botonCancelar = document.getElementById('botonCancelarUsuario');
  if (botonCancelar) {
    botonCancelar.addEventListener('click', ocultarFormularioUsuario);
  }

  // Formulario
  const formulario = document.getElementById('formularioUsuario');
  if (formulario) {
    formulario.addEventListener('submit', crearUsuario);
  }
}

// Mostrar formulario de nuevo usuario
function mostrarFormularioUsuario() {
  document.getElementById('formularioUsuarioContainer').classList.remove('oculto');
  document.getElementById('formularioUsuario').reset();
}

// Ocultar formulario
function ocultarFormularioUsuario() {
  document.getElementById('formularioUsuarioContainer').classList.add('oculto');
}

// Crear usuario
async function crearUsuario(e) {
  e.preventDefault();
  
  const usuario = {
    nombre: document.getElementById('usuarioNombre').value,
    usuario: document.getElementById('usuarioUsuario').value,
    password: document.getElementById('usuarioPassword').value,
    rol: document.getElementById('usuarioRol').value
  };
  
  try {
    const respuesta = await fetch(`${API_URL}/usuarios`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(usuario)
    });
    
    const datos = await respuesta.json();
    
    if (respuesta.ok) {
      mostrarMensaje(datos.mensaje, 'exito');
      ocultarFormularioUsuario();
      cargarUsuarios();
    } else {
      mostrarMensaje(datos.error, 'error');
    }
  } catch (error) {
    console.error('Error al crear usuario:', error);
    mostrarMensaje('Error al crear usuario', 'error');
  }
}
