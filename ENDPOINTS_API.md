# API Historia Clínica - Endpoints Completos

## Base URL
```
http://localhost:3000/api
```

## 1. Pacientes (Patients)
**Base Path:** `/patients`

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/patients` | Obtener todos los pacientes |
| GET | `/patients/:id` | Obtener paciente por ID |
| POST | `/patients` | Crear nuevo paciente |
| PUT | `/patients/:id` | Actualizar paciente |
| DELETE | `/patients/:id` | Eliminar paciente |

## 2. Padecimientos Actuales (PadecimientoActual)
**Base Path:** `/padecimientos`

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/padecimientos` | Crear nuevo padecimiento |
| GET | `/padecimientos/patient/:patientId` | Obtener padecimientos por paciente |
| GET | `/padecimientos/:id` | Obtener padecimiento por ID |
| PUT | `/padecimientos/:id` | Actualizar padecimiento |
| DELETE | `/padecimientos/:id` | Eliminar padecimiento |

## 3. Signos Vitales (SignosVitales)
**Base Path:** `/signos-vitales`

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/signos-vitales` | Crear nuevos signos vitales |
| GET | `/signos-vitales/patient/:patientId` | Obtener signos vitales por paciente |
| GET | `/signos-vitales/patient/:patientId/latest` | Obtener signos vitales más recientes |
| GET | `/signos-vitales/:id` | Obtener signos vitales por ID |
| PUT | `/signos-vitales/:id` | Actualizar signos vitales |
| DELETE | `/signos-vitales/:id` | Eliminar signos vitales |

## 4. Antecedentes Médicos (AntecedenteMedico)
**Base Path:** `/antecedentes`

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/antecedentes` | Crear nuevos antecedentes médicos |
| GET | `/antecedentes/patient/:patientId` | Obtener antecedentes por paciente |
| GET | `/antecedentes/patient/:patientId/latest` | Obtener antecedente más reciente |
| GET | `/antecedentes/:id` | Obtener antecedente por ID |
| PUT | `/antecedentes/:id` | Actualizar antecedente |
| DELETE | `/antecedentes/:id` | Eliminar antecedente |

## 5. Exploración Física (ExploracionFisica)
**Base Path:** `/exploraciones`

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/exploraciones` | Crear nueva exploración física |
| GET | `/exploraciones/patient/:patientId` | Obtener exploraciones por paciente |
| GET | `/exploraciones/patient/:patientId/latest` | Obtener exploración más reciente |
| GET | `/exploraciones/:id` | Obtener exploración por ID |
| PUT | `/exploraciones/:id` | Actualizar exploración |
| DELETE | `/exploraciones/:id` | Eliminar exploración |

## 6. Diagnósticos (Diagnostico)
**Base Path:** `/diagnosticos`

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/diagnosticos` | Crear nuevo diagnóstico |
| GET | `/diagnosticos/patient/:patientId` | Obtener diagnósticos por paciente |
| GET | `/diagnosticos/patient/:patientId/latest` | Obtener diagnóstico más reciente |
| GET | `/diagnosticos/search/cie10?cie10=CODE` | Buscar diagnósticos por CIE-10 |
| GET | `/diagnosticos/:id` | Obtener diagnóstico por ID |
| PUT | `/diagnosticos/:id` | Actualizar diagnóstico |
| DELETE | `/diagnosticos/:id` | Eliminar diagnóstico |

## 7. Planes de Tratamiento (PlanTratamiento)
**Base Path:** `/planes-tratamiento`

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/planes-tratamiento` | Crear nuevo plan de tratamiento |
| GET | `/planes-tratamiento/patient/:patientId` | Obtener planes por paciente |
| GET | `/planes-tratamiento/patient/:patientId/latest` | Obtener plan más reciente |
| GET | `/planes-tratamiento/:id` | Obtener plan por ID |
| PUT | `/planes-tratamiento/:id` | Actualizar plan |
| DELETE | `/planes-tratamiento/:id` | Eliminar plan |

## 8. Laboratorio y Estudios (LaboratorioEstudio)
**Base Path:** `/laboratorio-estudios`

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/laboratorio-estudios` | Crear nuevo estudio |
| GET | `/laboratorio-estudios/patient/:patientId` | Obtener estudios por paciente |
| GET | `/laboratorio-estudios/patient/:patientId/content-type?contentType=TYPE` | Obtener estudios por tipo de contenido |
| GET | `/laboratorio-estudios/patient/:patientId/search/filename?filename=NAME` | Buscar estudios por nombre de archivo |
| GET | `/laboratorio-estudios/patient/:patientId/stats` | Obtener estadísticas de estudios |
| GET | `/laboratorio-estudios/:id` | Obtener estudio por ID |
| PUT | `/laboratorio-estudios/:id` | Actualizar estudio |
| DELETE | `/laboratorio-estudios/:id` | Eliminar estudio |

## Estructura de Respuesta

Todas las respuestas siguen un formato estándar:

### Respuesta Exitosa
```json
{
  "success": true,
  "data": {
    // Datos de la respuesta
  }
}
```

### Respuesta de Error
```json
{
  "success": false,
  "error": "Mensaje de error descriptivo"
}
```

## Códigos de Estado HTTP

- `200` - OK (Operación exitosa)
- `201` - Created (Recurso creado exitosamente)
- `400` - Bad Request (Datos de entrada inválidos)
- `404` - Not Found (Recurso no encontrado)
- `500` - Internal Server Error (Error interno del servidor)

## Documentación Swagger

La documentación interactiva está disponible en:
```
http://localhost:3000/api-docs
```

## Notas Importantes

1. **Autenticación**: Todos los endpoints están abiertos por defecto. Se recomienda implementar autenticación JWT para producción.

2. **Validación**: Los controladores incluyen validación básica de existencia del paciente antes de crear registros relacionados.

3. **Relaciones**: Todos los modelos están relacionados con el modelo Patient a través de `patientId`.

4. **Timestamps**: Los modelos incluyen campos `createdAt` y `updatedAt` para auditoría.

5. **Búsquedas**: Se incluyen endpoints especializados para búsquedas comunes como CIE-10, tipos de contenido, etc. 