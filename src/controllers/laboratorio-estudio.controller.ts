import { Request, Response } from 'express';
import prisma from '../config/prisma';

// Crear nuevo estudio de laboratorio
export const createLaboratorioEstudioController = async (req: Request, res: Response) => {
  try {
    const { patientId, ...estudioData } = req.body;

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

    const newEstudio = await prisma.laboratorioEstudio.create({
      data: {
        ...estudioData,
        patientId: parseInt(patientId)
      }
    });

    res.status(201).json({
      success: true,
      data: {
        estudio: newEstudio
      }
    });
  } catch (error: any) {
    console.error("Error al crear estudio de laboratorio:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Obtener todos los estudios de laboratorio de un paciente
export const getEstudiosByPatientController = async (req: Request, res: Response) => {
  try {
    const { patientId } = req.params;

    const estudios = await prisma.laboratorioEstudio.findMany({
      where: { patientId: parseInt(patientId) },
      orderBy: { uploadedAt: 'desc' }
    });

    res.status(200).json({
      success: true,
      data: {
        estudios,
        count: estudios.length
      }
    });
  } catch (error: any) {
    console.error("Error al obtener estudios de laboratorio:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Obtener estudio específico por ID
export const getEstudioByIdController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const estudio = await prisma.laboratorioEstudio.findUnique({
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

    if (!estudio) {
      return res.status(404).json({
        success: false,
        error: 'Estudio de laboratorio no encontrado'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        estudio
      }
    });
  } catch (error: any) {
    console.error("Error al obtener estudio de laboratorio:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Actualizar estudio de laboratorio
export const updateEstudioController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updatedEstudio = await prisma.laboratorioEstudio.update({
      where: { id: parseInt(id) },
      data: updateData
    });

    res.status(200).json({
      success: true,
      data: {
        estudio: updatedEstudio
      }
    });
  } catch (error: any) {
    console.error("Error al actualizar estudio de laboratorio:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Eliminar estudio de laboratorio
export const deleteEstudioController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.laboratorioEstudio.delete({
      where: { id: parseInt(id) }
    });

    res.status(200).json({
      success: true,
      message: 'Estudio de laboratorio eliminado exitosamente'
    });
  } catch (error: any) {
    console.error("Error al eliminar estudio de laboratorio:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Obtener estudios por tipo de contenido
export const getEstudiosByContentTypeController = async (req: Request, res: Response) => {
  try {
    const { patientId } = req.params;
    const { contentType } = req.query;

    if (!contentType) {
      return res.status(400).json({
        success: false,
        error: 'Se requiere el tipo de contenido para la búsqueda'
      });
    }

    const estudios = await prisma.laboratorioEstudio.findMany({
      where: {
        patientId: parseInt(patientId),
        contentType: { contains: contentType as string }
      },
      orderBy: { uploadedAt: 'desc' }
    });

    res.status(200).json({
      success: true,
      data: {
        estudios,
        count: estudios.length
      }
    });
  } catch (error: any) {
    console.error("Error al obtener estudios por tipo de contenido:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Buscar estudios por nombre de archivo
export const searchEstudiosByFilenameController = async (req: Request, res: Response) => {
  try {
    const { patientId } = req.params;
    const { filename } = req.query;

    if (!filename) {
      return res.status(400).json({
        success: false,
        error: 'Se requiere el nombre del archivo para la búsqueda'
      });
    }

    const estudios = await prisma.laboratorioEstudio.findMany({
      where: {
        patientId: parseInt(patientId),
        filename: { contains: filename as string }
      },
      orderBy: { uploadedAt: 'desc' }
    });

    res.status(200).json({
      success: true,
      data: {
        estudios,
        count: estudios.length
      }
    });
  } catch (error: any) {
    console.error("Error al buscar estudios por nombre de archivo:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
};

// Obtener estadísticas de estudios por paciente
export const getEstudiosStatsByPatientController = async (req: Request, res: Response) => {
  try {
    const { patientId } = req.params;

    const totalEstudios = await prisma.laboratorioEstudio.count({
      where: { patientId: parseInt(patientId) }
    });

    const estudiosPorTipo = await prisma.laboratorioEstudio.groupBy({
      by: ['contentType'],
      where: { patientId: parseInt(patientId) },
      _count: {
        contentType: true
      }
    });

    const ultimoEstudio = await prisma.laboratorioEstudio.findFirst({
      where: { patientId: parseInt(patientId) },
      orderBy: { uploadedAt: 'desc' }
    });

    res.status(200).json({
      success: true,
      data: {
        totalEstudios,
        estudiosPorTipo,
        ultimoEstudio: ultimoEstudio ? ultimoEstudio.uploadedAt : null
      }
    });
  } catch (error: any) {
    console.error("Error al obtener estadísticas de estudios:", error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor.' 
    });
  }
}; 