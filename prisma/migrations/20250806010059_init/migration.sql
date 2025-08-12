-- CreateTable
CREATE TABLE "Patient" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "nombres" TEXT NOT NULL,
    "apellidos" TEXT NOT NULL,
    "fechaNacimiento" TEXT,
    "sexo" TEXT,
    "email" TEXT,
    "celular" TEXT,
    "sinCelular" BOOLEAN DEFAULT false,
    "tipoIdentificacion" TEXT,
    "numeroIdentificacion" TEXT NOT NULL,
    "telefono" TEXT,
    "aceptaWhatsapp" BOOLEAN DEFAULT true,
    "enviarCorreo" BOOLEAN DEFAULT true,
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

-- CreateIndex
CREATE UNIQUE INDEX "Patient_email_key" ON "Patient"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Patient_numeroIdentificacion_key" ON "Patient"("numeroIdentificacion");
