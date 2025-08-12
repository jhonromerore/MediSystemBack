import { Request, Response } from 'express';
import prisma from '../config/prisma';

// Crear nuevo diagnóstico
export const createDiagnosticoController = async (req: Request, res: Response) => {
  try {
    const { patientId, ...diagnosticoData } = req.body;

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

    const newDiagnostico = await prisma.diagnostico.create({
      data: {
        ...diagnosticoData,
        patientId: parseInt(patientId)
      }
    });

    res.status(201).json({
      success: true,
      data: {
        diagnostico: newDiagnostico
      }
    });
  } catch (error: any) {
    console.error("Error al crear diagnóstico:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Obtener todos los diagnósticos de un paciente
export const getDiagnosticosByPatientController = async (req: Request, res: Response) => {
  try {
    const { patientId } = req.params;

    const diagnosticos = await prisma.diagnostico.findMany({
      where: { patientId: parseInt(patientId) },
      orderBy: { createdAt: 'desc' }
    });

    res.status(200).json({
      success: true,
      data: {
        diagnosticos,
        count: diagnosticos.length
      }
    });
  } catch (error: any) {
    console.error("Error al obtener diagnósticos:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Obtener diagnóstico específico por ID
export const getDiagnosticoByIdController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const diagnostico = await prisma.diagnostico.findUnique({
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

    if (!diagnostico) {
      return res.status(404).json({
        success: false,
        error: 'Diagnóstico no encontrado'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        diagnostico
      }
    });
  } catch (error: any) {
    console.error("Error al obtener diagnóstico:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Actualizar diagnóstico
export const updateDiagnosticoController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updatedDiagnostico = await prisma.diagnostico.update({
      where: { id: parseInt(id) },
      data: updateData
    });

    res.status(200).json({
      success: true,
      data: {
        diagnostico: updatedDiagnostico
      }
    });
  } catch (error: any) {
    console.error("Error al actualizar diagnóstico:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Eliminar diagnóstico
export const deleteDiagnosticoController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.diagnostico.delete({
      where: { id: parseInt(id) }
    });

    res.status(200).json({
      success: true,
      message: 'Diagnóstico eliminado exitosamente'
    });
  } catch (error: any) {
    console.error("Error al eliminar diagnóstico:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Obtener el diagnóstico más reciente de un paciente
export const getLatestDiagnosticoController = async (req: Request, res: Response) => {
  try {
    const { patientId } = req.params;

    const latestDiagnostico = await prisma.diagnostico.findFirst({
      where: { patientId: parseInt(patientId) },
      orderBy: { createdAt: 'desc' }
    });

    if (!latestDiagnostico) {
      return res.status(404).json({
        success: false,
        error: 'No se encontraron diagnósticos para este paciente'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        diagnostico: latestDiagnostico
      }
    });
  } catch (error: any) {
    console.error("Error al obtener diagnóstico más reciente:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Buscar diagnósticos por código CIE-10
export const searchDiagnosticosByCIE10Controller = async (req: Request, res: Response) => {
  try {
    const { cie10 } = req.query;

    if (!cie10) {
      return res.status(400).json({
        success: false,
        error: 'Se requiere el código CIE-10 para la búsqueda'
      });
    }

    const diagnosticos = await prisma.diagnostico.findMany({
      where: {
        OR: [
          { cie10Principal: { contains: cie10 as string } },
          { cie10Descripcion: { contains: cie10 as string } }
        ]
      },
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

    res.status(200).json({
      success: true,
      data: {
        diagnosticos,
        count: diagnosticos.length
      }
    });
  } catch (error: any) {
    console.error("Error al buscar diagnósticos por CIE-10:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
}; 