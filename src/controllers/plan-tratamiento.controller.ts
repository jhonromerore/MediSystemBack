import { Request, Response } from 'express';
import prisma from '../config/prisma';

// Crear nuevo plan de tratamiento
export const createPlanTratamientoController = async (req: Request, res: Response) => {
  try {
    const { patientId, ...planData } = req.body;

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

    const newPlan = await prisma.planTratamiento.create({
      data: {
        ...planData,
        patientId: parseInt(patientId)
      }
    });

    res.status(201).json({
      success: true,
      data: {
        planTratamiento: newPlan
      }
    });
  } catch (error: any) {
    console.error("Error al crear plan de tratamiento:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Obtener todos los planes de tratamiento de un paciente
export const getPlanesByPatientController = async (req: Request, res: Response) => {
  try {
    const { patientId } = req.params;

    const planes = await prisma.planTratamiento.findMany({
      where: { patientId: parseInt(patientId) },
      orderBy: { createdAt: 'desc' }
    });

    res.status(200).json({
      success: true,
      data: {
        planes,
        count: planes.length
      }
    });
  } catch (error: any) {
    console.error("Error al obtener planes de tratamiento:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Obtener plan de tratamiento específico por ID
export const getPlanByIdController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const plan = await prisma.planTratamiento.findUnique({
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

    if (!plan) {
      return res.status(404).json({
        success: false,
        error: 'Plan de tratamiento no encontrado'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        planTratamiento: plan
      }
    });
  } catch (error: any) {
    console.error("Error al obtener plan de tratamiento:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Actualizar plan de tratamiento
export const updatePlanController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updatedPlan = await prisma.planTratamiento.update({
      where: { id: parseInt(id) },
      data: updateData
    });

    res.status(200).json({
      success: true,
      data: {
        planTratamiento: updatedPlan
      }
    });
  } catch (error: any) {
    console.error("Error al actualizar plan de tratamiento:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Eliminar plan de tratamiento
export const deletePlanController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.planTratamiento.delete({
      where: { id: parseInt(id) }
    });

    res.status(200).json({
      success: true,
      message: 'Plan de tratamiento eliminado exitosamente'
    });
  } catch (error: any) {
    console.error("Error al eliminar plan de tratamiento:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Obtener el plan de tratamiento más reciente de un paciente
export const getLatestPlanController = async (req: Request, res: Response) => {
  try {
    const { patientId } = req.params;

    const latestPlan = await prisma.planTratamiento.findFirst({
      where: { patientId: parseInt(patientId) },
      orderBy: { createdAt: 'desc' }
    });

    if (!latestPlan) {
      return res.status(404).json({
        success: false,
        error: 'No se encontraron planes de tratamiento para este paciente'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        planTratamiento: latestPlan
      }
    });
  } catch (error: any) {
    console.error("Error al obtener plan de tratamiento más reciente:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
}; 