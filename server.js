// Archivo: server.js (Versión Final, Completa y en Orden Correcto)

// 1. Importar las librerías
const express = require('express');
const cors = require('cors');

// 2. Crear la aplicación Express (¡AQUÍ SE DEFINE 'app'!)
const app = express();
const PORT = 3000;

// 3. Configurar los Middlewares
app.use(cors());
app.use(express.json());

// 4. Simular la Base de Datos
let patients = [];
let nextPatientId = 1;

// 5. Definir la Ruta (Endpoint) para crear un paciente
app.post('/api/patients', (req, res) => {
  console.log('PETICIÓN RECIBIDA: POST /api/patients');
  console.log('Datos recibidos:', req.body);
  
  const {
    nombres,
    apellidos,
    fechaNacimiento,
    sexo,
    numeroIdentificacion, // El nombre correcto de la variable
    // ...y el resto de campos que puedan llegar
  } = req.body;

  // Validación
  const missingFields = [];
  if (!nombres) missingFields.push('Nombres');
  if (!apellidos) missingFields.push('Apellidos');
  if (!fechaNacimiento) missingFields.push('Fecha de Nacimiento');
  if (!sexo) missingFields.push('Sexo');
  if (!numeroIdentificacion) missingFields.push('Número de Identificación');

  if (missingFields.length > 0) {
    const errorMessage = `Faltan campos obligatorios: ${missingFields.join(', ')}`;
    console.error('Error de validación:', errorMessage);
    return res.status(400).json({ success: false, error: errorMessage });
  }

  // Creación del Paciente
  const newPatient = {
    id: nextPatientId++,
    ...req.body,
    fechaCreacion: new Date().toISOString(),
  };

  patients.push(newPatient);
  console.log('PACIENTE GUARDADO EN MEMORIA:', newPatient);

  res.status(201).json({
    success: true,
    data: { patient: newPatient }
  });
});

// 6. Iniciar el Servidor
app.listen(PORT, () => {
  console.log(`¡Servidor backend completo corriendo en http://localhost:${PORT}!`);
});