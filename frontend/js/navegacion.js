// ========== MÓDULO DE NAVEGACIÓN ==========
import { capitalize } from './config.js';

// Inicializar navegación entre secciones
export function inicializarNavegacion() {
  const botonesMenu = document.querySelectorAll('.boton-menu');

  botonesMenu.forEach(boton => {
    boton.addEventListener('click', () => {
      const seccionDestino = boton.getAttribute('data-seccion');
      cambiarSeccion(seccionDestino);
    });
  });
}

// Cambiar a una sección específica
export function cambiarSeccion(nombreSeccion) {
  // Remover clase activa de todos los botones y secciones
  document.querySelectorAll('.boton-menu').forEach(b => b.classList.remove('activo'));
  document.querySelectorAll('.seccion').forEach(s => s.classList.remove('activa'));
  
  // Agregar clase activa al botón y sección correspondiente
  const boton = document.querySelector(`[data-seccion="${nombreSeccion}"]`);
  if (boton) {
    boton.classList.add('activo');
  }
  
  const seccion = document.getElementById(`seccion${capitalize(nombreSeccion)}`);
  if (seccion) {
    seccion.classList.add('activa');
  }
}
