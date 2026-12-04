// Proteger la página: sin token no se entra
if (!obtenerToken()) window.location.href = 'index.html';

const form = document.getElementById('form-estudiante');
const tabla = document.getElementById('tabla');
const alerta = document.getElementById('alerta');
const tituloForm = document.getElementById('titulo-form');
const btnCancelar = document.getElementById('btn-cancelar');

const usuario = obtenerUsuario();
if (usuario) document.getElementById('saludo').textContent = `Estudiantes - Hola, ${usuario.nombre}`;

document.getElementById('btn-salir').addEventListener('click', cerrarSesion);

// Si la API responde 401, el token venció: volver al login
function revisar401(resp) {
  if (resp.status === 401) {
    cerrarSesion();
    return true;
  }
  return false;
}

async function cargarTabla() {
  const { ok, data } = await EstudiantesService.listar();
  tabla.innerHTML = '';
  if (!ok) return mostrarAlerta(alerta, 'No se pudo cargar el listado', 'mal');

  if (data.length === 0) {
    tabla.innerHTML = '<tr><td colspan="6">No hay estudiantes todavía</td></tr>';
    return;
  }

  data.forEach((est) => {
    const fila = document.createElement('tr');
    fila.innerHTML = `
      <td>${est.id}</td>
      <td>${est.nombre}</td>
      <td>${est.correo}</td>
      <td>${est.carrera}</td>
      <td>${est.semestre}</td>
      <td>
        <button class="chico" data-accion="editar" data-id="${est.id}">Editar</button>
        <button class="chico secundario" data-accion="subir" data-id="${est.id}" data-sem="${est.semestre}">+1 sem.</button>
        <button class="chico peligro" data-accion="borrar" data-id="${est.id}">Borrar</button>
      </td>`;
    tabla.appendChild(fila);
  });
}

function resetearFormulario() {
  form.reset();
  form.elements.id.value = '';
  limpiarErrores(form);
  tituloForm.textContent = 'Nuevo estudiante';
  btnCancelar.classList.add('oculto');
}

btnCancelar.addEventListener('click', resetearFormulario);

// Crear (POST) o actualizar (PUT)
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  limpiarErrores(form);
  alerta.className = 'alerta';

  const datos = Object.fromEntries(new FormData(form));
  const id = datos.id;
  delete datos.id;

  const resp = id ? await EstudiantesService.actualizar(id, datos) : await EstudiantesService.crear(datos);
  if (revisar401(resp)) return;

  if (resp.ok) {
    mostrarAlerta(alerta, id ? 'Estudiante actualizado' : 'Estudiante creado', 'ok');
    resetearFormulario();
    cargarTabla();
  } else if (resp.status === 400) {
    mostrarErrores(form, resp.data.errores);
  } else {
    mostrarAlerta(alerta, resp.data.mensaje || 'Ocurrió un error', 'mal');
  }
});

// Botones de la tabla (delegación de eventos)
tabla.addEventListener('click', async (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  const { accion, id, sem } = btn.dataset;

  if (accion === 'editar') {
    const resp = await EstudiantesService.obtener(id); // GET por id
    if (!resp.ok) return mostrarAlerta(alerta, resp.data.mensaje, 'mal');
    const est = resp.data;
    form.elements.id.value = est.id;
    form.elements.nombre.value = est.nombre;
    form.elements.correo.value = est.correo;
    form.elements.carrera.value = est.carrera;
    form.elements.semestre.value = est.semestre;
    tituloForm.textContent = `Editando estudiante #${est.id}`;
    btnCancelar.classList.remove('oculto');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (accion === 'subir') {
    const resp = await EstudiantesService.modificar(id, { semestre: Number(sem) + 1 }); // PATCH
    if (revisar401(resp)) return;
    if (resp.ok) cargarTabla();
    else mostrarAlerta(alerta, resp.data.errores?.semestre || resp.data.mensaje, 'mal');
  }

  if (accion === 'borrar') {
    if (!confirm('¿Seguro que quieres borrar este estudiante?')) return;
    const resp = await EstudiantesService.eliminar(id); // DELETE
    if (revisar401(resp)) return;
    if (resp.ok) {
      mostrarAlerta(alerta, 'Estudiante eliminado', 'ok');
      cargarTabla();
    } else {
      mostrarAlerta(alerta, resp.data.mensaje, 'mal');
    }
  }
});

cargarTabla();
