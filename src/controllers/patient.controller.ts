// Archivo: src/controllers/patient.controller.ts
import { Request, Response } from 'express';
import prisma from '../config/prisma';

export const createPatientController = async (req: Request, res: Response) => {
  console.log('Controlador createPatientController activado');
  try {
    const patientData = req.body;

    // Usamos Prisma para crear el paciente en la base de datos
    const newPatient = await prisma.patient.create({
      data: patientData,
    });

    console.log('Paciente creado en la BD:', newPatient);

    // Enviamos la misma respuesta que el frontend espera
    res.status(201).json({
      success: true,
      data: {
        patient: newPatient,
      },
    });
  } catch (error: any) {
    console.error("Error al crear el paciente:", error);
    // Manejo de error si el número de identificación o email ya existen
    if (error.code === 'P2002') {
      return res.status(409).json({ // 409 Conflict
        success: false,
        error: `El campo ${error.meta.target.join(', ')} ya está en uso.`,
      });
    }
    res.status(500).json({ success: false, error: 'Error interno del servidor.' });
  }
};

// Obtener todos los pacientes
export const getAllPatientsController = async (req: Request, res: Response) => {
  console.log('Controlador getAllPatientsController activado');
  try {
    const patients = await prisma.patient.findMany({
      orderBy: { createdAt: 'desc' }
    });

    console.log(`Se encontraron ${patients.length} pacientes`);

    res.status(200).json({
      success: true,
      data: {
        patients,
        count: patients.length
      }
    });
  } catch (error: any) {
    console.error("Error al obtener pacientes:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Obtener paciente por ID
export const getPatientByIdController = async (req: Request, res: Response) => {
  console.log('Controlador getPatientByIdController activado');
  try {
    const { id } = req.params;
    const patientId = parseInt(id);

    if (isNaN(patientId)) {
      return res.status(400).json({
        success: false,
        error: 'ID de paciente inválido'
      });
    }

    const patient = await prisma.patient.findUnique({
      where: { id: patientId }
    });

    if (!patient) {
      return res.status(404).json({
        success: false,
        error: 'Paciente no encontrado'
      });
    }

    console.log('Paciente encontrado:', patient);

    res.status(200).json({
      success: true,
      data: {
        patient
      }
    });
  } catch (error: any) {
    console.error("Error al obtener paciente:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Actualizar paciente
export const updatePatientController = async (req: Request, res: Response) => {
  console.log('Controlador updatePatientController activado');
  try {
    const { id } = req.params;
    const patientId = parseInt(id);
    const updateData = req.body;

    if (isNaN(patientId)) {
      return res.status(400).json({
        success: false,
        error: 'ID de paciente inválido'
      });
    }

    // Verificar que el paciente existe
    const existingPatient = await prisma.patient.findUnique({
      where: { id: patientId }
    });

    if (!existingPatient) {
      return res.status(404).json({
        success: false,
        error: 'Paciente no encontrado'
      });
    }

    // Actualizar el paciente
    const updatedPatient = await prisma.patient.update({
      where: { id: patientId },
      data: updateData
    });

    console.log('Paciente actualizado:', updatedPatient);

    res.status(200).json({
      success: true,
      data: {
        patient: updatedPatient
      }
    });
  } catch (error: any) {
    console.error("Error al actualizar paciente:", error);
    // Manejo de error si el número de identificación o email ya existen
    if (error.code === 'P2002') {
      return res.status(409).json({ // 409 Conflict
        success: false,
        error: `El campo ${error.meta.target.join(', ')} ya está en uso.`,
      });
    }
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Eliminar paciente
export const deletePatientController = async (req: Request, res: Response) => {
  console.log('Controlador deletePatientController activado');
  try {
    const { id } = req.params;
    const patientId = parseInt(id);

    if (isNaN(patientId)) {
      return res.status(400).json({
        success: false,
        error: 'ID de paciente inválido'
      });
    }

    // Verificar que el paciente existe
    const existingPatient = await prisma.patient.findUnique({
      where: { id: patientId }
    });

    if (!existingPatient) {
      return res.status(404).json({
        success: false,
        error: 'Paciente no encontrado'
      });
    }

    // Eliminar el paciente (esto también eliminará registros relacionados debido a las relaciones en Prisma)
    await prisma.patient.delete({
      where: { id: patientId }
    });

    console.log('Paciente eliminado exitosamente');

    res.status(200).json({
      success: true,
      message: 'Paciente eliminado exitosamente'
    });
  } catch (error: any) {
    console.error("Error al eliminar paciente:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Buscar pacientes
export const searchPatientsController = async (req: Request, res: Response) => {
  console.log('Controlador searchPatientsController activado');
  try {
    const { query } = req.params;

    if (!query || query.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Término de búsqueda requerido'
      });
    }

    const searchTerm = query.trim();

    // Buscar pacientes por nombre, apellido o número de identificación
    const patients = await prisma.patient.findMany({
      where: {
        OR: [
          {
            nombres: {
              contains: searchTerm
            }
          },
          {
            apellidos: {
              contains: searchTerm
            }
          },
          {
            numeroIdentificacion: {
              contains: searchTerm
            }
          }
        ]
      },
      orderBy: { createdAt: 'desc' }
    });

    console.log(`Búsqueda "${searchTerm}" encontró ${patients.length} pacientes`);

    res.status(200).json({
      success: true,
      data: {
        patients,
        count: patients.length,
        searchTerm
      }
    });
  } catch (error: any) {
    console.error("Error al buscar pacientes:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};