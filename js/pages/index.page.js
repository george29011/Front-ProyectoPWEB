// Si ya hay sesión, ir directo al CRUD
if (obtenerToken()) window.location.href = 'app.html';

const formLogin = document.getElementById('form-login');
const formRegistro = document.getElementById('form-registro');
const alerta = document.getElementById('alerta');
const tabLogin = document.getElementById('tab-login');
const tabRegistro = document.getElementById('tab-registro');

function mostrar(vista) {
  const esLogin = vista === 'login';
  formLogin.classList.toggle('oculto', !esLogin);
  formRegistro.classList.toggle('oculto', esLogin);
  tabLogin.classList.toggle('activa', esLogin);
  tabRegistro.classList.toggle('activa', !esLogin);
  alerta.className = 'alerta';
  limpiarErrores(formLogin);
  limpiarErrores(formRegistro);
}

tabLogin.addEventListener('click', () => mostrar('login'));
tabRegistro.addEventListener('click', () => mostrar('registro'));

formLogin.addEventListener('submit', async (e) => {
  e.preventDefault();
  limpiarErrores(formLogin);
  const datos = Object.fromEntries(new FormData(formLogin));
  try {
    const { ok, status, data } = await AuthService.login(datos);
    if (ok) {
      guardarSesion(data.token, data.usuario);
      window.location.href = 'app.html';
    } else if (status === 400) {
      mostrarErrores(formLogin, data.errores);
    } else {
      mostrarAlerta(alerta, data.mensaje, 'mal');
    }
  } catch {
    mostrarAlerta(alerta, 'No se pudo conectar con la API', 'mal');
  }
});

formRegistro.addEventListener('submit', async (e) => {
  e.preventDefault();
  limpiarErrores(formRegistro);
  const datos = Object.fromEntries(new FormData(formRegistro));
  try {
    const { ok, status, data } = await AuthService.registrar(datos);
    if (ok) {
      formRegistro.reset();
      mostrar('login');
      mostrarAlerta(alerta, 'Cuenta creada. Ahora inicia sesión.', 'ok');
    } else if (status === 400) {
      mostrarErrores(formRegistro, data.errores);
    } else {
      mostrarAlerta(alerta, data.mensaje, 'mal');
    }
  } catch {
    mostrarAlerta(alerta, 'No se pudo conectar con la API', 'mal');
  }
});
