{
  "formulario": "login",
  "titulo": "Iniciar sesión",
  "endpoint": "/users",
  "metodo": "GET",
  "consulta": "/users?email={email}",
  "campos": [
    {
      "nombre": "email",
      "etiqueta": "Correo electrónico",
      "tipo": "email",
      "placeholder": "Ej: usuario@correo.com",
      "requerido": true,
      "validaciones": {
        "patron": "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$"
      },
      "mensajeError": "Ingresa un correo electrónico válido."
    },
    {
      "nombre": "password",
      "etiqueta": "Contraseña",
      "tipo": "password",
      "requerido": true,
      "mensajeError": "Ingresa tu contraseña."
    }
  ],
  "mensajes": {
    "credencialesInvalidas": "Correo o contraseña incorrectos.",
    "errorServidor": "No se pudo conectar con el servidor. Intenta más tarde.",
    "exito": "Bienvenido/a, {name}."
  },
  "sesion": {
    "almacenamiento": "sessionStorage",
    "clave": "usuarioActivo",
    "datosGuardados": ["id", "name", "document", "email", "role"],
    "noGuardar": ["password"]
  },
  "alExito": {
    "redirigirA": "dashboard.html"
  },
  "usuariosDePrueba": [
    {
      "id": "1",
      "name": "Laura Martínez Ríos",
      "document": "1012345678",
      "birthDate": "1995-03-22",
      "email": "laura.martinez@correo.com",
      "phone": "3101234567",
      "password": "Laura1234",
      "role": "client",
      "createdAt": "2026-12-01T09:00:00.000Z"
    },
    {
      "id": "2",
      "name": "Carlos Gómez Herrera",
      "document": "1098765432",
      "birthDate": "1988-11-05",
      "email": "carlos.gomez@correo.com",
      "phone": "3209876543",
      "password": "Carlos1234",
      "role": "client",
      "createdAt": "2026-12-02T14:15:00.000Z"
    },
    {
      "id": "3",
      "name": "Ana Sofía Torres",
      "document": "1055443322",
      "birthDate": "2000-07-30",
      "email": "ana.torres@correo.com",
      "phone": "3155443322",
      "password": "AnaSofia1234",
      "role": "client",
      "createdAt": "2026-12-03T16:45:00.000Z"
    }
  ]
}
