// Archivo: src/server.ts
import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import { specs } from './config/swagger';
import patientRoutes from './routes/patient.routes';
import padecimientoRoutes from './routes/padecimiento.routes';
import signosVitalesRoutes from './routes/signos-vitales.routes';
import antecedenteMedicoRoutes from './routes/antecedente-medico.routes';
import exploracionFisicaRoutes from './routes/exploracion-fisica.routes';
import diagnosticoRoutes from './routes/diagnostico.routes';
import planTratamientoRoutes from './routes/plan-tratamiento.routes';
import laboratorioEstudioRoutes from './routes/laboratorio-estudio.routes';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Configuración de Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'API Historia Clínica - Documentación'
}));

// Rutas de la API
app.use('/api/patients', patientRoutes);
app.use('/api/padecimientos', padecimientoRoutes);
app.use('/api/signos-vitales', signosVitalesRoutes);
app.use('/api/antecedentes', antecedenteMedicoRoutes);
app.use('/api/exploraciones', exploracionFisicaRoutes);
app.use('/api/diagnosticos', diagnosticoRoutes);
app.use('/api/planes-tratamiento', planTratamientoRoutes);
app.use('/api/laboratorio-estudios', laboratorioEstudioRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Servidor modular corriendo en http://localhost:${PORT}`);
  console.log(`📚 Documentación Swagger disponible en http://localhost:${PORT}/api-docs`);
});