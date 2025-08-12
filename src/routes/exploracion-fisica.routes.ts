import { Router } from 'express';
import {
  createExploracionFisicaController,
  getExploracionesByPatientController,
  getExploracionByIdController,
  updateExploracionController,
  deleteExploracionController,
  getLatestExploracionController
} from '../controllers/exploracion-fisica.controller';

const router = Router();

// Crear nueva exploración física
router.post('/', createExploracionFisicaController);

// Obtener todas las exploraciones físicas de un paciente
router.get('/patient/:patientId', getExploracionesByPatientController);

// Obtener la exploración física más reciente de un paciente
router.get('/patient/:patientId/latest', getLatestExploracionController);

// Obtener exploración física específica por ID
router.get('/:id', getExploracionByIdController);

// Actualizar exploración física
router.put('/:id', updateExploracionController);

// Eliminar exploración física
router.delete('/:id', deleteExploracionController);

export default router; 