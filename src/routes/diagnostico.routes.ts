import { Router } from 'express';
import {
  createDiagnosticoController,
  getDiagnosticosByPatientController,
  getDiagnosticoByIdController,
  updateDiagnosticoController,
  deleteDiagnosticoController,
  getLatestDiagnosticoController,
  searchDiagnosticosByCIE10Controller
} from '../controllers/diagnostico.controller';

const router = Router();

// Crear nuevo diagnóstico
router.post('/', createDiagnosticoController);

// Obtener todos los diagnósticos de un paciente
router.get('/patient/:patientId', getDiagnosticosByPatientController);

// Obtener el diagnóstico más reciente de un paciente
router.get('/patient/:patientId/latest', getLatestDiagnosticoController);

// Buscar diagnósticos por código CIE-10
router.get('/search/cie10', searchDiagnosticosByCIE10Controller);

// Obtener diagnóstico específico por ID
router.get('/:id', getDiagnosticoByIdController);

// Actualizar diagnóstico
router.put('/:id', updateDiagnosticoController);

// Eliminar diagnóstico
router.delete('/:id', deleteDiagnosticoController);

export default router; 