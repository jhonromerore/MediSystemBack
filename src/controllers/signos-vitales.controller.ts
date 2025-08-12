import { Request, Response } from 'express';
import prisma from '../config/prisma';

// Crear nuevos signos vitales
export const createSignosVitalesController = async (req: Request, res: Response) => {
  try {
    const { patientId, ...signosData } = req.body;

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

    const newSignosVitales = await prisma.signosVitales.create({
      data: {
        ...signosData,
        patientId: parseInt(patientId)
      }
    });

    res.status(201).json({
      success: true,
      data: {
        signosVitales: newSignosVitales
      }
    });
  } catch (error: any) {
    console.error("Error al crear signos vitales:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Obtener todos los signos vitales de un paciente
export const getSignosVitalesByPatientController = async (req: Request, res: Response) => {
  try {
    const { patientId } = req.params;

    const signosVitales = await prisma.signosVitales.findMany({
      where: { patientId: parseInt(patientId) },
      orderBy: { createdAt: 'desc' }
    });

    res.status(200).json({
      success: true,
      data: {
        signosVitales,
        count: signosVitales.length
      }
    });
  } catch (error: any) {
    console.error("Error al obtener signos vitales:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Obtener signos vitales específicos por ID
export const getSignosVitalesByIdController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const signosVitales = await prisma.signosVitales.findUnique({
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

    if (!signosVitales) {
      return res.status(404).json({
        success: false,
        error: 'Signos vitales no encontrados'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        signosVitales
      }
    });
  } catch (error: any) {
    console.error("Error al obtener signos vitales:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Actualizar signos vitales
export const updateSignosVitalesController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updatedSignosVitales = await prisma.signosVitales.update({
      where: { id: parseInt(id) },
      data: updateData
    });

    res.status(200).json({
      success: true,
      data: {
        signosVitales: updatedSignosVitales
      }
    });
  } catch (error: any) {
    console.error("Error al actualizar signos vitales:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Eliminar signos vitales
export const deleteSignosVitalesController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.signosVitales.delete({
      where: { id: parseInt(id) }
    });

    res.status(200).json({
      success: true,
      message: 'Signos vitales eliminados exitosamente'
    });
  } catch (error: any) {
    console.error("Error al eliminar signos vitales:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Obtener los signos vitales más recientes de un paciente
export const getLatestSignosVitalesController = async (req: Request, res: Response) => {
  try {
    const { patientId } = req.params;

    const latestSignosVitales = await prisma.signosVitales.findFirst({
      where: { patientId: parseInt(patientId) },
      orderBy: { createdAt: 'desc' }
    });

    if (!latestSignosVitales) {
      return res.status(404).json({
        success: false,
        error: 'No se encontraron signos vitales para este paciente'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        signosVitales: latestSignosVitales
      }
    });
  } catch (error: any) {
    console.error("Error al obtener signos vitales más recientes:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
}; 