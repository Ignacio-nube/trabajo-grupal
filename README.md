# 🏪 Sistema de Administración de Negocio

Sistema web completo para la gestión de un negocio, desarrollado con **Node.js**, **Express** y **MySQL**. Incluye gestión de productos, ventas, caja y usuarios.

## 📋 Características

- ✅ Login básico de usuarios
- 📦 **Gestión de Productos**: Crear, editar, eliminar y visualizar productos con control de stock
- 💰 **Gestión de Ventas**: Registrar ventas con múltiples productos y ver historial
- 💵 **Gestión de Caja**: Apertura, cierre y movimientos de caja
- 👥 **Gestión de Usuarios**: Crear usuarios con diferentes roles (admin, vendedor, cajero)
- 🎨 Interfaz moderna y responsive
- 📱 Compatible con dispositivos móviles

## 🛠️ Tecnologías Utilizadas

### Backend
- Node.js
- Express.js
- MySQL2
- CORS

### Frontend
- HTML5
- CSS3
- JavaScript (Vanilla - sin frameworks)

## 📁 Estructura del Proyecto

```
negocio_web/
├── bd.sql                          # Script de base de datos
├── backend/
│   ├── .env                        # Variables de entorno
│   ├── server.js                   # Servidor principal
│   ├── package.json                # Dependencias del proyecto
│   ├── config/
│   │   └── db.js                   # Configuración de MySQL
│   ├── rutas/
│   │   ├── usuarios.js             # Rutas de usuarios
│   │   ├── productos.js            # Rutas de productos
│   │   ├── ventas.js               # Rutas de ventas
│   │   └── caja.js                 # Rutas de caja
│   └── controladores/
│       ├── usuariosController.js   # Lógica de usuarios
│       ├── productosController.js  # Lógica de productos
│       ├── ventasController.js     # Lógica de ventas
│       └── cajaController.js       # Lógica de caja
└── frontend/
    ├── index.html                  # Interfaz principal
    ├── style.css                   # Estilos
    └── js/                         # Módulos JavaScript
        ├── app.js                  # Inicializador principal
        ├── config.js               # Configuración y utilidades
        ├── login.js                # Módulo de login
        ├── navegacion.js           # Módulo de navegación
        ├── productos.js            # Módulo de productos
        ├── ventas.js               # Módulo de ventas
        ├── caja.js                 # Módulo de caja
        └── usuarios.js             # Módulo de usuarios
```

## 🚀 Instalación y Configuración

### 1. Requisitos Previos

- **Node.js** (versión 14 o superior) - [Descargar](https://nodejs.org/)
- **MySQL** (versión 5.7 o superior) - [Descargar](https://dev.mysql.com/downloads/)
- Editor de código (recomendado: VS Code)

### 2. Configurar la Base de Datos

1. Abre MySQL Workbench o la consola de MySQL
2. Ejecuta el archivo `bd.sql` para crear la base de datos y las tablas:

```sql
mysql -u root -p < bd.sql
```

O copia y pega el contenido del archivo `bd.sql` en tu cliente MySQL.

3. **Crear un usuario de prueba** (opcional):

```sql
USE negocio_db;

INSERT INTO usuarios (nombre, usuario, password, rol) 
VALUES ('Administrador', 'admin', 'admin123', 'admin');

INSERT INTO usuarios (nombre, usuario, password, rol) 
VALUES ('Vendedor Demo', 'vendedor', '123456', 'vendedor');
```

### 3. Configurar el Backend

1. Navega a la carpeta `backend`:

```powershell
cd backend
```

2. Instala las dependencias:

```powershell
npm install
```

3. **Crea el archivo `.env`** en la carpeta `backend` con la siguiente configuración:

```env
# Configuración del Servidor
PORT=3000

# Configuración de la Base de Datos MySQL
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=negocio_db
DB_CONNECTION_LIMIT=10

# Modo de Desarrollo
NODE_ENV=development
```

⚠️ **IMPORTANTE**: Cambia `DB_USER` y `DB_PASSWORD` según tu configuración de MySQL.

### 4. Iniciar el Servidor

Desde la carpeta `backend`, ejecuta:

```powershell
npm start
```

O para desarrollo con auto-recarga:

```powershell
npm run dev
```

Deberías ver:

```
╔════════════════════════════════════════════╗
║  🚀 Servidor iniciado correctamente       ║
║  📡 Puerto: 3000                           ║
║  🌐 URL: http://localhost:3000            ║
╚════════════════════════════════════════════╝
✅ Conexión exitosa a la base de datos MySQL
```

### 5. Acceder al Sistema

1. Abre tu navegador web
2. Ve a: `http://localhost:3000`
3. Inicia sesión con las credenciales creadas:
   - Usuario: `admin`
   - Contraseña: `admin123`

## 🎯 Uso del Sistema

### Login
- Ingresa con tu usuario y contraseña
- El sistema valida las credenciales contra la base de datos

### Gestión de Productos
- **Crear producto**: Clic en "+ Nuevo Producto", completa el formulario
- **Editar producto**: Clic en "✏️ Editar" en la tabla
- **Eliminar producto**: Clic en "🗑️ Eliminar" (con confirmación)
- Todos los cambios se reflejan en tiempo real

### Gestión de Ventas
- **Nueva venta**: 
  1. Clic en "+ Nueva Venta"
  2. Selecciona productos y cantidades
  3. Clic en "Agregar" para cada producto
  4. Revisa el total y confirma
- **Ver detalle**: Clic en "👁️ Ver Detalle" para ver productos vendidos
- El stock se actualiza automáticamente

### Gestión de Caja
- **Abrir caja**: Ingresa el monto de apertura
- **Movimientos**: Registra entradas y salidas de dinero
- **Cerrar caja**: Ingresa el monto final de cierre
- Solo puede haber una caja abierta por día

### Gestión de Usuarios
- **Crear usuario**: Completa nombre, usuario, contraseña y rol
- Roles disponibles: Administrador, Vendedor, Cajero
- No se pueden editar usuarios (puedes agregar esta funcionalidad)

## 📡 API Endpoints

### Usuarios
- `POST /api/usuarios/login` - Iniciar sesión
- `GET /api/usuarios` - Obtener todos los usuarios
- `POST /api/usuarios` - Crear nuevo usuario

### Productos
- `GET /api/productos` - Listar productos
- `GET /api/productos/:id` - Obtener producto por ID
- `POST /api/productos` - Crear producto
- `PUT /api/productos/:id` - Actualizar producto
- `DELETE /api/productos/:id` - Eliminar producto

### Ventas
- `GET /api/ventas` - Listar ventas
- `GET /api/ventas/:id` - Detalle de venta
- `POST /api/ventas` - Registrar venta

### Caja
- `GET /api/caja/estado` - Estado de caja actual
- `POST /api/caja/apertura` - Abrir caja
- `POST /api/caja/cierre` - Cerrar caja
- `GET /api/caja/movimientos` - Listar movimientos
- `POST /api/caja/movimientos` - Registrar movimiento

## 🔧 Solución de Problemas

### Error de conexión a MySQL
```
❌ Error al conectar a la base de datos
```
**Solución**: Verifica usuario, contraseña y que MySQL esté corriendo.

### Puerto 3000 ya en uso
```
Error: listen EADDRINUSE
```
**Solución**: Cambia el puerto en `server.js` o detén el proceso que lo usa.

### Error al cargar productos/ventas
**Solución**: Verifica que la base de datos esté creada y que el servidor esté corriendo.

## 📝 Notas Importantes

- ⚠️ **Este es un sistema didáctico**: No usa JWT ni cifrado de contraseñas (bcrypt)
- 🔐 **Para producción**: Implementa autenticación robusta y cifrado
- 💾 **Backup**: Respalda tu base de datos regularmente
- 🎓 **Objetivo educativo**: Perfecto para aprender Node.js, Express y MySQL

## 🚀 Mejoras Sugeridas

- [ ] Implementar JWT para autenticación
- [ ] Usar bcrypt para cifrar contraseñas
- [ ] Agregar paginación en las tablas
- [ ] Implementar búsqueda y filtros
- [ ] Agregar reportes en PDF
- [ ] Implementar edición de usuarios
- [ ] Agregar gráficos de estadísticas
- [ ] Implementar control de permisos por rol

## 👨‍💻 Autor

Sistema desarrollado para el **Primer Parcial de Programación IV - UTN**

## 📄 Licencia

Este proyecto es de código abierto y está disponible para fines educativos.

---

**¡Listo para usar! 🎉**

Si tienes dudas o problemas, revisa la sección de solución de problemas o consulta los comentarios en el código.
# trabajo-grupal
