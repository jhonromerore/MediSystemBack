import { Router } from 'express';
import {
  createPlanTratamientoController,
  getPlanesByPatientController,
  getPlanByIdController,
  updatePlanController,
  deletePlanController,
  getLatestPlanController
} from '../controllers/plan-tratamiento.controller';

const router = Router();

// Crear nuevo plan de tratamiento
router.post('/', createPlanTratamientoController);

// Obtener todos los planes de tratamiento de un paciente
router.get('/patient/:patientId', getPlanesByPatientController);

// Obtener el plan de tratamiento más reciente de un paciente
router.get('/patient/:patientId/latest', getLatestPlanController);

// Obtener plan de tratamiento específico por ID
router.get('/:id', getPlanByIdController);

// Actualizar plan de tratamiento
router.put('/:id', updatePlanController);

// Eliminar plan de tratamiento
router.delete('/:id', deletePlanController);

export default router; 