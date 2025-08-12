import { Request, Response } from 'express';
import prisma from '../config/prisma';

// Crear nueva exploración física
export const createExploracionFisicaController = async (req: Request, res: Response) => {
  try {
    const { patientId, ...exploracionData } = req.body;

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

    const newExploracion = await prisma.exploracionFisica.create({
      data: {
        ...exploracionData,
        patientId: parseInt(patientId)
      }
    });

    res.status(201).json({
      success: true,
      data: {
        exploracion: newExploracion
      }
    });
  } catch (error: any) {
    console.error("Error al crear exploración física:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Obtener todas las exploraciones físicas de un paciente
export const getExploracionesByPatientController = async (req: Request, res: Response) => {
  try {
    const { patientId } = req.params;

    const exploraciones = await prisma.exploracionFisica.findMany({
      where: { patientId: parseInt(patientId) },
      orderBy: { createdAt: 'desc' }
    });

    res.status(200).json({
      success: true,
      data: {
        exploraciones,
        count: exploraciones.length
      }
    });
  } catch (error: any) {
    console.error("Error al obtener exploraciones físicas:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Obtener exploración física específica por ID
export const getExploracionByIdController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const exploracion = await prisma.exploracionFisica.findUnique({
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

    if (!exploracion) {
      return res.status(404).json({
        success: false,
        error: 'Exploración física no encontrada'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        exploracion
      }
    });
  } catch (error: any) {
    console.error("Error al obtener exploración física:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Actualizar exploración física
export const updateExploracionController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updatedExploracion = await prisma.exploracionFisica.update({
      where: { id: parseInt(id) },
      data: updateData
    });

    res.status(200).json({
      success: true,
      data: {
        exploracion: updatedExploracion
      }
    });
  } catch (error: any) {
    console.error("Error al actualizar exploración física:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Eliminar exploración física
export const deleteExploracionController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.exploracionFisica.delete({
      where: { id: parseInt(id) }
    });

    res.status(200).json({
      success: true,
      message: 'Exploración física eliminada exitosamente'
    });
  } catch (error: any) {
    console.error("Error al eliminar exploración física:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Obtener la exploración física más reciente de un paciente
export const getLatestExploracionController = async (req: Request, res: Response) => {
  try {
    const { patientId } = req.params;

    const latestExploracion = await prisma.exploracionFisica.findFirst({
      where: { patientId: parseInt(patientId) },
      orderBy: { createdAt: 'desc' }
    });

    if (!latestExploracion) {
      return res.status(404).json({
        success: false,
        error: 'No se encontraron exploraciones físicas para este paciente'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        exploracion: latestExploracion
      }
    });
  } catch (error: any) {
    console.error("Error al obtener exploración física más reciente:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
}; 