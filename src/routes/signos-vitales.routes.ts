import { Router } from 'express';
import {
  createSignosVitalesController,
  getSignosVitalesByPatientController,
  getSignosVitalesByIdController,
  updateSignosVitalesController,
  deleteSignosVitalesController,
  getLatestSignosVitalesController
} from '../controllers/signos-vitales.controller';

const router = Router();

// Crear nuevos signos vitales
router.post('/', createSignosVitalesController);

// Obtener todos los signos vitales de un paciente
router.get('/patient/:patientId', getSignosVitalesByPatientController);

// Obtener los signos vitales más recientes de un paciente
router.get('/patient/:patientId/latest', getLatestSignosVitalesController);

// Obtener signos vitales específicos por ID
router.get('/:id', getSignosVitalesByIdController);

// Actualizar signos vitales
router.put('/:id', updateSignosVitalesController);

// Eliminar signos vitales
router.delete('/:id', deleteSignosVitalesController);

export default router; 