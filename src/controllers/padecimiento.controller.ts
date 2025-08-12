import { Request, Response } from 'express';
import prisma from '../config/prisma';

// Crear un nuevo padecimiento actual
export const createPadecimientoController = async (req: Request, res: Response) => {
  try {
    const { patientId, ...padecimientoData } = req.body;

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

    const newPadecimiento = await prisma.padecimientoActual.create({
      data: {
        ...padecimientoData,
        patientId: parseInt(patientId)
      }
    });

    res.status(201).json({
      success: true,
      data: {
        padecimiento: newPadecimiento
      }
    });
  } catch (error: any) {
    console.error("Error al crear padecimiento actual:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Obtener todos los padecimientos de un paciente
export const getPadecimientosByPatientController = async (req: Request, res: Response) => {
  try {
    const { patientId } = req.params;

    const padecimientos = await prisma.padecimientoActual.findMany({
      where: { patientId: parseInt(patientId) },
      orderBy: { createdAt: 'desc' }
    });

    res.status(200).json({
      success: true,
      data: {
        padecimientos,
        count: padecimientos.length
      }
    });
  } catch (error: any) {
    console.error("Error al obtener padecimientos:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Obtener un padecimiento específico
export const getPadecimientoByIdController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const padecimiento = await prisma.padecimientoActual.findUnique({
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

    if (!padecimiento) {
      return res.status(404).json({
        success: false,
        error: 'Padecimiento no encontrado'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        padecimiento
      }
    });
  } catch (error: any) {
    console.error("Error al obtener padecimiento:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Actualizar un padecimiento
export const updatePadecimientoController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updatedPadecimiento = await prisma.padecimientoActual.update({
      where: { id: parseInt(id) },
      data: updateData
    });

    res.status(200).json({
      success: true,
      data: {
        padecimiento: updatedPadecimiento
      }
    });
  } catch (error: any) {
    console.error("Error al actualizar padecimiento:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Eliminar un padecimiento
export const deletePadecimientoController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.padecimientoActual.delete({
      where: { id: parseInt(id) }
    });

    res.status(200).json({
      success: true,
      message: 'Padecimiento eliminado exitosamente'
    });
  } catch (error: any) {
    console.error("Error al eliminar padecimiento:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
}; 