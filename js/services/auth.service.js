// Todos los fetch de login y registro viven aquí
const AuthService = {
  async registrar(datos) {
    const res = await fetch(`${API_URL}/auth/registro`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    });
    return { ok: res.ok, status: res.status, data: await res.json() };
  },

  async login(datos) {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    });
    return { ok: res.ok, status: res.status, data: await res.json() };
  }
};
