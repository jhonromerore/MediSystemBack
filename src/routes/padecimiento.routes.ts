import { Router } from 'express';
import {
  createPadecimientoController,
  getPadecimientosByPatientController,
  getPadecimientoByIdController,
  updatePadecimientoController,
  deletePadecimientoController
} from '../controllers/padecimiento.controller';

const router = Router();

// Crear nuevo padecimiento
router.post('/', createPadecimientoController);

// Obtener todos los padecimientos de un paciente
router.get('/patient/:patientId', getPadecimientosByPatientController);

// Obtener padecimiento específico por ID
router.get('/:id', getPadecimientoByIdController);

// Actualizar padecimiento
router.put('/:id', updatePadecimientoController);

// Eliminar padecimiento
router.delete('/:id', deletePadecimientoController);

export default router; 