{
  "formulario": "registro",
  "titulo": "Crear cuenta",
  "endpoint": "/users",
  "metodo": "POST",
  "campos": [
    {
      "nombre": "name",
      "etiqueta": "Nombre completo",
      "tipo": "text",
      "placeholder": "Ej: Daniel Pérez Gómez",
      "requerido": true,
      "validaciones": {
        "minLength": 3,
        "maxLength": 80,
        "patron": "^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$"
      },
      "mensajeError": "Ingresa tu nombre completo (solo letras y espacios)."
    },
    {
      "nombre": "document",
      "etiqueta": "Cédula",
      "tipo": "text",
      "placeholder": "Ej: 1023456789",
      "requerido": true,
      "unico": true,
      "validaciones": {
        "minLength": 6,
        "maxLength": 10,
        "patron": "^[0-9]+$"
      },
      "mensajeError": "La cédula debe tener entre 6 y 10 dígitos numéricos.",
      "mensajeDuplicado": "Ya existe un usuario registrado con esta cédula."
    },
    {
      "nombre": "birthDate",
      "etiqueta": "Fecha de nacimiento",
      "tipo": "date",
      "formato": "YYYY-MM-DD",
      "requerido": true,
      "validaciones": {
        "edadMinima": 18,
        "permitirFechaFutura": false
      },
      "mensajeError": "Ingresa una fecha válida.",
      "mensajeMenorDeEdad": "Debes ser mayor de 18 años. Acércate a la oficina más cercana."
    },
    {
      "nombre": "email",
      "etiqueta": "Correo electrónico",
      "tipo": "email",
      "placeholder": "Ej: usuario@correo.com",
      "requerido": true,
      "unico": true,
      "validaciones": {
        "patron": "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$"
      },
      "mensajeError": "Ingresa un correo electrónico válido.",
      "mensajeDuplicado": "Este correo ya está registrado."
    },
    {
      "nombre": "phone",
      "etiqueta": "Número de teléfono",
      "tipo": "tel",
      "placeholder": "Ej: 3001234567",
      "requerido": true,
      "validaciones": {
        "minLength": 10,
        "maxLength": 10,
        "patron": "^[0-9]{10}$"
      },
      "mensajeError": "El teléfono debe tener 10 dígitos."
    },
    {
      "nombre": "password",
      "etiqueta": "Contraseña",
      "tipo": "password",
      "requerido": true,
      "validaciones": {
        "minLength": 8,
        "patron": "^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,}$"
      },
      "mensajeError": "Mínimo 8 caracteres, con al menos una mayúscula, una minúscula y un número."
    },
    {
      "nombre": "confirmPassword",
      "etiqueta": "Confirmación de contraseña",
      "tipo": "password",
      "requerido": true,
      "guardarEnBaseDeDatos": false,
      "validaciones": {
        "igualA": "password"
      },
      "mensajeError": "Las contraseñas no coinciden."
    }
  ],
  "valoresAutomaticos": {
    "role": "client",
    "createdAt": "fecha y hora actual en formato ISO"
  },
  "alExito": {
    "mensaje": "Registro exitoso. Ya puedes iniciar sesión.",
    "redirigirA": "login.html"
  },
  "ejemploRegistroGuardado": {
    "id": "4",
    "name": "Daniel Pérez Gómez",
    "document": "1023456789",
    "birthDate": "2002-05-14",
    "email": "daniel.perez@correo.com",
    "phone": "3001234567",
    "password": "Clave1234",
    "role": "client",
    "createdAt": "2026-12-11T10:30:00.000Z"
  }
}
