-- CreateTable
CREATE TABLE "PadecimientoActual" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "motivoConsulta" TEXT,
    "inicioEvolucion" TEXT,
    "sintomasAsociados" TEXT,
    "tratamientoPrevio" TEXT,
    "patientId" INTEGER NOT NULL,
    CONSTRAINT "PadecimientoActual_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "SignosVitales" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "temperaturaC" REAL,
    "frecuenciaCardiaca" INTEGER,
    "frecuenciaRespiratoria" INTEGER,
    "presionSistolica" INTEGER,
    "presionDiastolica" INTEGER,
    "saturacionOxigeno" INTEGER,
    "pesoKg" REAL,
    "tallaCm" REAL,
    "imc" REAL,
    "patientId" INTEGER NOT NULL,
    CONSTRAINT "SignosVitales_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AntecedenteMedico" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "personalesPatologicos" TEXT,
    "personalesNoPatologicos" TEXT,
    "familiares" TEXT,
    "ginecoObstetricos" TEXT,
    "quirurgicos" TEXT,
    "alergiasReacciones" TEXT,
    "medicamentosActuales" TEXT,
    "patientId" INTEGER NOT NULL,
    CONSTRAINT "AntecedenteMedico_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ExploracionFisica" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "aspectoGeneral" TEXT,
    "estadoConciencia" TEXT,
    "orientacion" TEXT,
    "hidratacionColoracion" TEXT,
    "constitucionActitud" TEXT,
    "faciesMarcha" TEXT,
    "cabezaCuello" TEXT,
    "cardiopulmonar" TEXT,
    "abdomen" TEXT,
    "extremidades" TEXT,
    "neurologico" TEXT,
    "pielGanglios" TEXT,
    "impresionClinica" TEXT,
    "observacionesAdicionales" TEXT,
    "patientId" INTEGER NOT NULL,
    CONSTRAINT "ExploracionFisica_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Diagnostico" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "diagnosticoPrincipal" TEXT,
    "diagnosticosSecundarios" TEXT,
    "diagnosticoDiferencial" TEXT,
    "cie10Principal" TEXT,
    "cie10Descripcion" TEXT,
    "patientId" INTEGER NOT NULL,
    CONSTRAINT "Diagnostico_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "PlanTratamiento" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "tratamientoFarmacologico" TEXT,
    "indicacionesMedicas" TEXT,
    "recomendacionesEducacion" TEXT,
    "planSeguimientoProximaCita" TEXT,
    "patientId" INTEGER NOT NULL,
    CONSTRAINT "PlanTratamiento_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "LaboratorioEstudio" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "uploadedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "filename" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "contentType" TEXT,
    "notas" TEXT,
    "patientId" INTEGER NOT NULL,
    CONSTRAINT "LaboratorioEstudio_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Patient" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "nombres" TEXT NOT NULL,
    "apellidos" TEXT NOT NULL,
    "fechaNacimiento" TEXT,
    "sexo" TEXT,
    "email" TEXT,
    "celular" TEXT,
    "sinCelular" BOOLEAN NOT NULL DEFAULT false,
    "tipoIdentificacion" TEXT,
    "numeroIdentificacion" TEXT NOT NULL,
    "telefono" TEXT,
    "aceptaWhatsapp" BOOLEAN NOT NULL DEFAULT true,
    "enviarCorreo" BOOLEAN NOT NULL DEFAULT true,
    "direccion" TEXT,
    "pais" TEXT,
    "estado" TEXT,
    "ciudad" TEXT,
    "codigoPostal" TEXT,
    "numeroExterior" TEXT,
    "numeroInterior" TEXT,
    "notas" TEXT,
    "foto" TEXT,
    "edad" TEXT,
    "ocupacion" TEXT,
    "estadoCivil" TEXT,
    "contactoEmergencia" TEXT
);
INSERT INTO "new_Patient" ("aceptaWhatsapp", "apellidos", "celular", "ciudad", "codigoPostal", "contactoEmergencia", "createdAt", "direccion", "edad", "email", "enviarCorreo", "estado", "estadoCivil", "fechaNacimiento", "foto", "id", "nombres", "notas", "numeroExterior", "numeroIdentificacion", "numeroInterior", "ocupacion", "pais", "sexo", "sinCelular", "telefono", "tipoIdentificacion", "updatedAt") SELECT coalesce("aceptaWhatsapp", true) AS "aceptaWhatsapp", "apellidos", "celular", "ciudad", "codigoPostal", "contactoEmergencia", "createdAt", "direccion", "edad", "email", coalesce("enviarCorreo", true) AS "enviarCorreo", "estado", "estadoCivil", "fechaNacimiento", "foto", "id", "nombres", "notas", "numeroExterior", "numeroIdentificacion", "numeroInterior", "ocupacion", "pais", "sexo", coalesce("sinCelular", false) AS "sinCelular", "telefono", "tipoIdentificacion", "updatedAt" FROM "Patient";
DROP TABLE "Patient";
ALTER TABLE "new_Patient" RENAME TO "Patient";
CREATE UNIQUE INDEX "Patient_email_key" ON "Patient"("email");
CREATE UNIQUE INDEX "Patient_numeroIdentificacion_key" ON "Patient"("numeroIdentificacion");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "PadecimientoActual_patientId_idx" ON "PadecimientoActual"("patientId");

-- CreateIndex
CREATE INDEX "SignosVitales_patientId_idx" ON "SignosVitales"("patientId");

-- CreateIndex
CREATE INDEX "AntecedenteMedico_patientId_idx" ON "AntecedenteMedico"("patientId");

-- CreateIndex
CREATE INDEX "ExploracionFisica_patientId_idx" ON "ExploracionFisica"("patientId");

-- CreateIndex
CREATE INDEX "Diagnostico_patientId_idx" ON "Diagnostico"("patientId");

-- CreateIndex
CREATE INDEX "PlanTratamiento_patientId_idx" ON "PlanTratamiento"("patientId");

-- CreateIndex
CREATE INDEX "LaboratorioEstudio_patientId_idx" ON "LaboratorioEstudio"("patientId");
