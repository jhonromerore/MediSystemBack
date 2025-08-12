import { Router } from 'express';
import {
  createAntecedenteMedicoController,
  getAntecedentesByPatientController,
  getAntecedenteByIdController,
  updateAntecedenteController,
  deleteAntecedenteController,
  getLatestAntecedenteController
} from '../controllers/antecedente-medico.controller';

const router = Router();

// Crear nuevos antecedentes médicos
router.post('/', createAntecedenteMedicoController);

// Obtener todos los antecedentes médicos de un paciente
router.get('/patient/:patientId', getAntecedentesByPatientController);

// Obtener el antecedente médico más reciente de un paciente
router.get('/patient/:patientId/latest', getLatestAntecedenteController);

// Obtener antecedente médico específico por ID
router.get('/:id', getAntecedenteByIdController);

// Actualizar antecedente médico
router.put('/:id', updateAntecedenteController);

// Eliminar antecedente médico
router.delete('/:id', deleteAntecedenteController);

export default router; 