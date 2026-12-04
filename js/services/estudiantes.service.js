// Todos los fetch del CRUD de estudiantes viven aquí
function cabeceras(conToken = false) {
  const h = { 'Content-Type': 'application/json' };
  if (conToken) h.Authorization = `Bearer ${obtenerToken()}`;
  return h;
}

async function leer(res) {
  // El DELETE responde 204 sin cuerpo
  const data = res.status === 204 ? null : await res.json();
  return { ok: res.ok, status: res.status, data };
}

const EstudiantesService = {
  listar: async () => leer(await fetch(`${API_URL}/estudiantes`)),

  obtener: async (id) => leer(await fetch(`${API_URL}/estudiantes/${id}`)),

  crear: async (datos) =>
    leer(await fetch(`${API_URL}/estudiantes`, { method: 'POST', headers: cabeceras(true), body: JSON.stringify(datos) })),

  actualizar: async (id, datos) =>
    leer(await fetch(`${API_URL}/estudiantes/${id}`, { method: 'PUT', headers: cabeceras(true), body: JSON.stringify(datos) })),

  modificar: async (id, datos) =>
    leer(await fetch(`${API_URL}/estudiantes/${id}`, { method: 'PATCH', headers: cabeceras(true), body: JSON.stringify(datos) })),

  eliminar: async (id) =>
    leer(await fetch(`${API_URL}/estudiantes/${id}`, { method: 'DELETE', headers: cabeceras(true) }))
};
