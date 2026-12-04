# Página de Estudiantes (front-end)

HTML, CSS y JavaScript puro. Consume la API de estudiantes con `fetch`.
El `localStorage` solo guarda el token JWT (y el nombre para el saludo).

## Cómo ejecutarla
1. Levanta primero la API (ver el README del repositorio del back-end).
2. Revisa `js/config.js`: la variable `API_URL` debe apuntar a tu API (por defecto `http://localhost:3000`).
3. Abre la carpeta con la extensión **Live Server** de VS Code (clic derecho en `index.html` > Open with Live Server), o con `npx serve .`.

## Funciones
- Registro, inicio y cierre de sesión (`index.html`).
- CRUD completo con los 6 endpoints (`app.html`): listar, obtener por id (al editar), crear, actualizar (PUT), modificar (PATCH, botón "+1 sem.") y borrar.
- Cada petición protegida envía `Authorization: Bearer <token>`.
- Los errores de la API aparecen debajo de su campo.

## Estructura
```
proyecto-front/
├── index.html          login y registro
├── app.html            el CRUD
├── css/estilos.css
└── js/
    ├── config.js       la URL de la API
    ├── sesion.js       guarda y borra el token
    ├── pages/          DOM y eventos
    └── services/       todos los fetch
        ├── auth.service.js
        └── estudiantes.service.js
```
