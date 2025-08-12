import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Historia Clínica',
      version: '1.0.0',
      description: 'API para gestión de pacientes en sistema de historia clínica',
      contact: {
        name: 'Desarrollador',
        email: 'desarrollador@ejemplo.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor de desarrollo'
      }
    ],
    components: {
      schemas: {
        Patient: {
          type: 'object',
          properties: {
            id: { type: 'integer', description: 'ID único del paciente' },
            nombres: { type: 'string', description: 'Nombres del paciente' },
            apellidos: { type: 'string', description: 'Apellidos del paciente' },
            fechaNacimiento: { type: 'string', description: 'Fecha de nacimiento' },
            sexo: { type: 'string', enum: ['Masculino', 'Femenino', 'Otro'] },
            email: { type: 'string', description: 'Correo electrónico' },
            celular: { type: 'string', description: 'Número de celular' },
            sinCelular: { type: 'boolean', description: 'Indica si no tiene celular' },
            tipoIdentificacion: { type: 'string', description: 'Tipo de identificación' },
            numeroIdentificacion: { type: 'string', description: 'Número de identificación' },
            telefono: { type: 'string', description: 'Número de teléfono fijo' },
            aceptaWhatsapp: { type: 'boolean', description: 'Acepta WhatsApp' },
            enviarCorreo: { type: 'boolean', description: 'Acepta correos' },
            direccion: { type: 'string', description: 'Dirección del paciente' },
            pais: { type: 'string', description: 'País de residencia' },
            estado: { type: 'string', description: 'Estado/Provincia' },
            ciudad: { type: 'string', description: 'Ciudad' },
            codigoPostal: { type: 'string', description: 'Código postal' },
            ocupacion: { type: 'string', description: 'Ocupación del paciente' },
            estadoCivil: { type: 'string', enum: ['Soltero', 'Casado', 'Divorciado', 'Viudo', 'Unión Libre'] },
            nombreEmergencia: { type: 'string', description: 'Nombre del contacto de emergencia' },
            telefonoEmergencia: { type: 'string', description: 'Teléfono del contacto de emergencia' },
            parentescoEmergencia: { type: 'string', description: 'Parentesco con el contacto de emergencia' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        PadecimientoActual: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            patientId: { type: 'integer' },
            motivoConsulta: { type: 'string' },
            inicioEvolucion: { type: 'string' },
            sintomasAsociados: { type: 'string' },
            tratamientoPrevio: { type: 'string' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        SignosVitales: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            patientId: { type: 'integer' },
            temperaturaC: { type: 'number' },
            frecuenciaCardiaca: { type: 'integer' },
            frecuenciaRespiratoria: { type: 'integer' },
            presionSistolica: { type: 'integer' },
            presionDiastolica: { type: 'integer' },
            saturacionOxigeno: { type: 'integer' },
            pesoKg: { type: 'number' },
            tallaCm: { type: 'number' },
            imc: { type: 'number' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        AntecedenteMedico: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            patientId: { type: 'integer' },
            historialPatologico: { type: 'string' },
            historialNoPatologico: { type: 'string' },
            antecedentesFamiliares: { type: 'string' },
            antecedentesGinecoObstetricos: { type: 'string' },
            cirugiasPrevias: { type: 'string' },
            alergias: { type: 'string' },
            medicamentosActuales: { type: 'string' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        ExploracionFisica: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            patientId: { type: 'integer' },
            aspectoGeneral: { type: 'string' },
            nivelConciencia: { type: 'string' },
            orientacion: { type: 'string' },
            cabezaCuello: { type: 'string' },
            sistemaCardiopulmonar: { type: 'string' },
            abdomen: { type: 'string' },
            extremidades: { type: 'string' },
            hallazgosClinicos: { type: 'string' },
            impresionClinica: { type: 'string' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        Diagnostico: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            patientId: { type: 'integer' },
            diagnosticoPrincipal: { type: 'string' },
            diagnosticosSecundarios: { type: 'string' },
            diagnosticosDiferenciales: { type: 'string' },
            cie10Principal: { type: 'string' },
            cie10Descripcion: { type: 'string' },
            observaciones: { type: 'string' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        PlanTratamiento: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            patientId: { type: 'integer' },
            tratamientoFarmacologico: { type: 'string' },
            indicacionesMedicas: { type: 'string' },
            recomendaciones: { type: 'string' },
            planSeguimiento: { type: 'string' },
            proximaCita: { type: 'string', format: 'date' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        LaboratorioEstudio: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            patientId: { type: 'integer' },
            filename: { type: 'string' },
            originalName: { type: 'string' },
            fileSize: { type: 'integer' },
            url: { type: 'string' },
            contentType: { type: 'string' },
            notas: { type: 'string' },
            uploadedAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        Error: {
          type: 'object',
          properties: {
            success: { type: 'boolean' },
            error: { type: 'string' }
          }
        }
      }
    },
    paths: {
      // Endpoints de Pacientes
      '/api/patients': {
        post: {
          tags: ['Pacientes'],
          summary: 'Crear un nuevo paciente',
          description: 'Crea un nuevo registro de paciente en el sistema',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Patient' }
              }
            }
          },
          responses: {
            201: {
              description: 'Paciente creado exitosamente',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean' },
                      data: { $ref: '#/components/schemas/Patient' }
                    }
                  }
                }
              }
            },
            400: { $ref: '#/components/schemas/Error' },
            500: { $ref: '#/components/schemas/Error' }
          }
        },
        get: {
          tags: ['Pacientes'],
          summary: 'Obtener todos los pacientes',
          description: 'Retorna una lista de todos los pacientes registrados',
          responses: {
            200: {
              description: 'Lista de pacientes obtenida exitosamente',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean' },
                      data: {
                        type: 'array',
                        items: { $ref: '#/components/schemas/Patient' }
                      }
                    }
                  }
                }
              }
            },
            500: { $ref: '#/components/schemas/Error' }
          }
        }
      },
      '/api/patients/{id}': {
        get: {
          tags: ['Pacientes'],
          summary: 'Obtener paciente por ID',
          description: 'Obtiene la información de un paciente específico por su ID',
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              description: 'ID del paciente',
              schema: { type: 'integer' }
            }
          ],
          responses: {
            200: {
              description: 'Paciente obtenido exitosamente',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean' },
                      data: { $ref: '#/components/schemas/Patient' }
                    }
                  }
                }
              }
            },
            404: { $ref: '#/components/schemas/Error' },
            500: { $ref: '#/components/schemas/Error' }
          }
        },
        put: {
          tags: ['Pacientes'],
          summary: 'Actualizar paciente',
          description: 'Actualiza la información de un paciente existente',
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              description: 'ID del paciente',
              schema: { type: 'integer' }
            }
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Patient' }
              }
            }
          },
          responses: {
            200: {
              description: 'Paciente actualizado exitosamente',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean' },
                      data: { $ref: '#/components/schemas/Patient' }
                    }
                  }
                }
              }
            },
            404: { $ref: '#/components/schemas/Error' },
            500: { $ref: '#/components/schemas/Error' }
          }
        },
        delete: {
          tags: ['Pacientes'],
          summary: 'Eliminar paciente',
          description: 'Elimina un paciente del sistema',
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              description: 'ID del paciente',
              schema: { type: 'integer' }
            }
          ],
          responses: {
            200: {
              description: 'Paciente eliminado exitosamente',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean' },
                      message: { type: 'string' }
                    }
                  }
                }
              }
            },
            404: { $ref: '#/components/schemas/Error' },
            500: { $ref: '#/components/schemas/Error' }
          }
        }
      },
      '/api/patients/search/{query}': {
        get: {
          tags: ['Pacientes'],
          summary: 'Buscar pacientes',
          description: 'Busca pacientes por nombre, apellido o número de identificación',
          parameters: [
            {
              name: 'query',
              in: 'path',
              required: true,
              description: 'Término de búsqueda',
              schema: { type: 'string' }
            }
          ],
          responses: {
            200: {
              description: 'Búsqueda realizada exitosamente',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean' },
                      data: {
                        type: 'array',
                        items: { $ref: '#/components/schemas/Patient' }
                      }
                    }
                  }
                }
              }
            },
            500: { $ref: '#/components/schemas/Error' }
          }
        }
      },
      // Endpoints de Padecimiento Actual
      '/api/padecimientos': {
        post: {
          tags: ['Padecimiento Actual'],
          summary: 'Crear nuevo padecimiento actual',
          description: 'Crea un nuevo registro de padecimiento actual para un paciente',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    patientId: { type: 'integer', description: 'ID del paciente' },
                    motivoConsulta: { type: 'string', description: 'Motivo principal de la consulta' },
                    inicioEvolucion: { type: 'string', description: 'Cuándo comenzó el problema' },
                    sintomasAsociados: { type: 'string', description: 'Síntomas que presenta' },
                    tratamientoPrevio: { type: 'string', description: 'Tratamientos anteriores' }
                  },
                  required: ['patientId', 'motivoConsulta']
                }
              }
            }
          },
          responses: {
            201: {
              description: 'Padecimiento creado exitosamente',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean' },
                      data: {
                        type: 'object',
                        properties: {
                          padecimiento: { $ref: '#/components/schemas/PadecimientoActual' }
                        }
                      }
                    }
                  }
                }
              }
            },
            404: { $ref: '#/components/schemas/Error' },
            500: { $ref: '#/components/schemas/Error' }
          }
        }
      },
      '/api/padecimientos/patient/{patientId}': {
        get: {
          tags: ['Padecimiento Actual'],
          summary: 'Obtener padecimientos por paciente',
          description: 'Obtiene todos los padecimientos actuales de un paciente específico',
          parameters: [
            {
              name: 'patientId',
              in: 'path',
              required: true,
              description: 'ID del paciente',
              schema: { type: 'integer' }
            }
          ],
          responses: {
            200: {
              description: 'Lista de padecimientos obtenida exitosamente',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean' },
                      data: {
                        type: 'object',
                        properties: {
                          padecimientos: {
                            type: 'array',
                            items: { $ref: '#/components/schemas/PadecimientoActual' }
                          }
                        }
                      }
                    }
                  }
                }
              }
            },
            404: { $ref: '#/components/schemas/Error' },
            500: { $ref: '#/components/schemas/Error' }
          }
        }
      },
      '/api/padecimientos/{id}': {
        get: {
          tags: ['Padecimiento Actual'],
          summary: 'Obtener padecimiento por ID',
          description: 'Obtiene un padecimiento específico por su ID',
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              description: 'ID del padecimiento',
              schema: { type: 'integer' }
            }
          ],
          responses: {
            200: {
              description: 'Padecimiento obtenido exitosamente',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean' },
                      data: {
                        type: 'object',
                        properties: {
                          padecimiento: { $ref: '#/components/schemas/PadecimientoActual' }
                        }
                      }
                    }
                  }
                }
              }
            },
            404: { $ref: '#/components/schemas/Error' },
            500: { $ref: '#/components/schemas/Error' }
          }
        },
        put: {
          tags: ['Padecimiento Actual'],
          summary: 'Actualizar padecimiento actual',
          description: 'Actualiza un padecimiento actual existente',
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              description: 'ID del padecimiento',
              schema: { type: 'integer' }
            }
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    motivoConsulta: { type: 'string' },
                    inicioEvolucion: { type: 'string' },
                    sintomasAsociados: { type: 'string' },
                    tratamientoPrevio: { type: 'string' }
                  }
                }
              }
            }
          },
          responses: {
            200: {
              description: 'Padecimiento actual actualizado exitosamente',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean' },
                      data: {
                        type: 'object',
                        properties: {
                          padecimiento: { $ref: '#/components/schemas/PadecimientoActual' }
                        }
                      }
                    }
                  }
                }
              }
            },
            404: { $ref: '#/components/schemas/Error' },
            500: { $ref: '#/components/schemas/Error' }
          }
        },
        delete: {
          tags: ['Padecimiento Actual'],
          summary: 'Eliminar padecimiento actual',
          description: 'Elimina un padecimiento actual',
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              description: 'ID del padecimiento',
              schema: { type: 'integer' }
            }
          ],
          responses: {
            200: {
              description: 'Padecimiento actual eliminado exitosamente',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean' },
                      message: { type: 'string' }
                    }
                  }
                }
              }
            },
            404: { $ref: '#/components/schemas/Error' },
            500: { $ref: '#/components/schemas/Error' }
          }
        }
      },
      // Endpoints de Signos Vitales
      '/api/signos-vitales': {
        post: {
          tags: ['Signos Vitales'],
          summary: 'Crear nuevos signos vitales',
          description: 'Crea un nuevo registro de signos vitales para un paciente',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    patientId: { type: 'integer', description: 'ID del paciente' },
                    temperaturaC: { type: 'number', description: 'Temperatura en grados Celsius' },
                    frecuenciaCardiaca: { type: 'integer', description: 'Pulsaciones por minuto' },
                    frecuenciaRespiratoria: { type: 'integer', description: 'Respiraciones por minuto' },
                    presionSistolica: { type: 'integer', description: 'Presión sistólica en mmHg' },
                    presionDiastolica: { type: 'integer', description: 'Presión diastólica en mmHg' },
                    saturacionOxigeno: { type: 'integer', description: 'Saturación de oxígeno en %' },
                    pesoKg: { type: 'number', description: 'Peso en kilogramos' },
                    tallaCm: { type: 'number', description: 'Talla en centímetros' },
                    imc: { type: 'number', description: 'Índice de masa corporal' }
                  },
                  required: ['patientId']
                }
              }
            }
          },
          responses: {
            201: {
              description: 'Signos vitales creados exitosamente',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean' },
                      data: {
                        type: 'object',
                        properties: {
                          signosVitales: { $ref: '#/components/schemas/SignosVitales' }
                        }
                      }
                    }
                  }
                }
              }
            },
            404: { $ref: '#/components/schemas/Error' },
            500: { $ref: '#/components/schemas/Error' }
          }
        }
      },
      '/api/signos-vitales/patient/{patientId}': {
        get: {
          tags: ['Signos Vitales'],
          summary: 'Obtener signos vitales por paciente',
          description: 'Obtiene todos los registros de signos vitales de un paciente específico',
          parameters: [
            {
              name: 'patientId',
              in: 'path',
              required: true,
              description: 'ID del paciente',
              schema: { type: 'integer' }
            }
          ],
          responses: {
            200: {
              description: 'Lista de signos vitales obtenida exitosamente',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean' },
                      data: {
                        type: 'object',
                        properties: {
                          signosVitales: {
                            type: 'array',
                            items: { $ref: '#/components/schemas/SignosVitales' }
                          }
                        }
                      }
                    }
                  }
                }
              }
            },
            404: { $ref: '#/components/schemas/Error' },
            500: { $ref: '#/components/schemas/Error' }
          }
        }
      },
      '/api/signos-vitales/latest/{patientId}': {
        get: {
          tags: ['Signos Vitales'],
          summary: 'Obtener signos vitales más recientes',
          description: 'Obtiene el registro más reciente de signos vitales de un paciente',
          parameters: [
            {
              name: 'patientId',
              in: 'path',
              required: true,
              description: 'ID del paciente',
              schema: { type: 'integer' }
            }
          ],
          responses: {
            200: {
              description: 'Signos vitales más recientes obtenidos exitosamente',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean' },
                      data: {
                        type: 'object',
                        properties: {
                          signosVitales: { $ref: '#/components/schemas/SignosVitales' }
                        }
                      }
                    }
                  }
                }
              }
            },
            404: { $ref: '#/components/schemas/Error' },
            500: { $ref: '#/components/schemas/Error' }
          }
        }
      },
      '/api/signos-vitales/{id}': {
        get: {
          tags: ['Signos Vitales'],
          summary: 'Obtener signos vitales por ID',
          description: 'Obtiene un registro específico de signos vitales por su ID',
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              description: 'ID del registro',
              schema: { type: 'integer' }
            }
          ],
          responses: {
            200: {
              description: 'Signos vitales obtenidos exitosamente',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean' },
                      data: {
                        type: 'object',
                        properties: {
                          signosVitales: { $ref: '#/components/schemas/SignosVitales' }
                        }
                      }
                    }
                  }
                }
              }
            },
            404: { $ref: '#/components/schemas/Error' },
            500: { $ref: '#/components/schemas/Error' }
          }
        },
        put: {
          tags: ['Signos Vitales'],
          summary: 'Actualizar signos vitales',
          description: 'Actualiza un registro existente de signos vitales',
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              description: 'ID del registro',
              schema: { type: 'integer' }
            }
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    temperaturaC: { type: 'number' },
                    frecuenciaCardiaca: { type: 'integer' },
                    frecuenciaRespiratoria: { type: 'integer' },
                    presionSistolica: { type: 'integer' },
                    presionDiastolica: { type: 'integer' },
                    saturacionOxigeno: { type: 'integer' },
                    pesoKg: { type: 'number' },
                    tallaCm: { type: 'number' },
                    imc: { type: 'number' }
                  }
                }
              }
            }
          },
          responses: {
            200: {
              description: 'Signos vitales actualizados exitosamente',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean' },
                      data: {
                        type: 'object',
                        properties: {
                          signosVitales: { $ref: '#/components/schemas/SignosVitales' }
                        }
                      }
                    }
                  }
                }
              }
            },
            404: { $ref: '#/components/schemas/Error' },
            500: { $ref: '#/components/schemas/Error' }
          }
        },
        delete: {
          tags: ['Signos Vitales'],
          summary: 'Eliminar signos vitales',
          description: 'Elimina un registro de signos vitales',
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              description: 'ID del registro',
              schema: { type: 'integer' }
            }
          ],
          responses: {
            200: {
              description: 'Signos vitales eliminados exitosamente',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      success: { type: 'boolean' },
                      message: { type: 'string' }
                    }
                  }
                }
              }
            },
            404: { $ref: '#/components/schemas/Error' },
            500: { $ref: '#/components/schemas/Error' }
          }
        }
      }
    }
  },
  apis: ['./src/routes/*.ts', './src/controllers/*.ts']
};

export const specs = swaggerJsdoc(options); 