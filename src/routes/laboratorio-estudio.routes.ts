import { Router } from 'express';
import {
  createLaboratorioEstudioController,
  getEstudiosByPatientController,
  getEstudioByIdController,
  updateEstudioController,
  deleteEstudioController,
  getEstudiosByContentTypeController,
  searchEstudiosByFilenameController,
  getEstudiosStatsByPatientController
} from '../controllers/laboratorio-estudio.controller';

const router = Router();

// Crear nuevo estudio de laboratorio
router.post('/', createLaboratorioEstudioController);

// Obtener todos los estudios de laboratorio de un paciente
router.get('/patient/:patientId', getEstudiosByPatientController);

// Obtener estudios por tipo de contenido
router.get('/patient/:patientId/content-type', getEstudiosByContentTypeController);

// Buscar estudios por nombre de archivo
router.get('/patient/:patientId/search/filename', searchEstudiosByFilenameController);

// Obtener estadísticas de estudios por paciente
router.get('/patient/:patientId/stats', getEstudiosStatsByPatientController);

// Obtener estudio específico por ID
router.get('/:id', getEstudioByIdController);

// Actualizar estudio de laboratorio
router.put('/:id', updateEstudioController);

// Eliminar estudio de laboratorio
router.delete('/:id', deleteEstudioController);

export default router; 