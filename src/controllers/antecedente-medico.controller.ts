import { Request, Response } from 'express';
import prisma from '../config/prisma';

// Crear nuevos antecedentes médicos
export const createAntecedenteMedicoController = async (req: Request, res: Response) => {
  try {
    const { patientId, ...antecedenteData } = req.body;

    // Verificar que el paciente existe
    const patient = await prisma.patient.findUnique({
      where: { id: parseInt(patientId) }
    });

    if (!patient) {
      return res.status(404).json({
        success: false,
        error: 'Paciente no encontrado'
      });
    }

    const newAntecedente = await prisma.antecedenteMedico.create({
      data: {
        ...antecedenteData,
        patientId: parseInt(patientId)
      }
    });

    res.status(201).json({
      success: true,
      data: {
        antecedente: newAntecedente
      }
    });
  } catch (error: any) {
    console.error("Error al crear antecedente médico:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Obtener todos los antecedentes médicos de un paciente
export const getAntecedentesByPatientController = async (req: Request, res: Response) => {
  try {
    const { patientId } = req.params;

    const antecedentes = await prisma.antecedenteMedico.findMany({
      where: { patientId: parseInt(patientId) },
      orderBy: { createdAt: 'desc' }
    });

    res.status(200).json({
      success: true,
      data: {
        antecedentes,
        count: antecedentes.length
      }
    });
  } catch (error: any) {
    console.error("Error al obtener antecedentes médicos:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Obtener antecedente médico específico por ID
export const getAntecedenteByIdController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const antecedente = await prisma.antecedenteMedico.findUnique({
      where: { id: parseInt(id) },
      include: {
        patient: {
          select: {
            id: true,
            nombres: true,
            apellidos: true,
            numeroIdentificacion: true
          }
        }
      }
    });

    if (!antecedente) {
      return res.status(404).json({
        success: false,
        error: 'Antecedente médico no encontrado'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        antecedente
      }
    });
  } catch (error: any) {
    console.error("Error al obtener antecedente médico:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Actualizar antecedente médico
export const updateAntecedenteController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updatedAntecedente = await prisma.antecedenteMedico.update({
      where: { id: parseInt(id) },
      data: updateData
    });

    res.status(200).json({
      success: true,
      data: {
        antecedente: updatedAntecedente
      }
    });
  } catch (error: any) {
    console.error("Error al actualizar antecedente médico:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Eliminar antecedente médico
export const deleteAntecedenteController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.antecedenteMedico.delete({
      where: { id: parseInt(id) }
    });

    res.status(200).json({
      success: true,
      message: 'Antecedente médico eliminado exitosamente'
    });
  } catch (error: any) {
    console.error("Error al eliminar antecedente médico:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Obtener el antecedente médico más reciente de un paciente
export const getLatestAntecedenteController = async (req: Request, res: Response) => {
  try {
    const { patientId } = req.params;

    const latestAntecedente = await prisma.antecedenteMedico.findFirst({
      where: { patientId: parseInt(patientId) },
      orderBy: { createdAt: 'desc' }
    });

    if (!latestAntecedente) {
      return res.status(404).json({
        success: false,
        error: 'No se encontraron antecedentes médicos para este paciente'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        antecedente: latestAntecedente
      }
    });
  } catch (error: any) {
    console.error("Error al obtener antecedente médico más reciente:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
}; 