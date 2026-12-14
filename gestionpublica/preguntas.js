const PREGUNTAS = [
  // ================= NIVEL BÁSICO (Preguntas 1 a 6) =================
  {
    id: 1,
    nivel: "Básico",
    bloom: "Recordar",
    texto: "¿Cuáles son los tres componentes o partes que regulan el funcionamiento de la Cadena de Abastecimiento Público según el Reglamento del Decreto Legislativo N.° 1439 (D.S. N.° 217-2019-EF)? (Marque las alternativas correctas)",
    opciones: [
      "Programación",
      "Adquisiciones",
      "Administración de bienes",
      "Endeudamiento externo",
      "Recaudación tributaria"
    ],
    correctas: [0, 1, 2]
  },
  {
    id: 2,
    nivel: "Básico",
    bloom: "Recordar",
    texto: "¿Qué órgano del Ministerio de Economía y Finanzas actúa como ente rector del Sistema Nacional de Abastecimiento (SNA) y aprueba el diseño y las actualizaciones del SIGA? (Marque la respuesta correcta)",
    opciones: [
      "Dirección General de Abastecimiento (DGA)",
      "Superintendencia Nacional de Bienes Estatales (SBN)",
      "Centro Nacional de Planeamiento Estratégico (CEPLAN)",
      "Superintendencia Nacional de Aduanas y de Administración Tributaria (SUNAT)",
      "Secretaría de Gestión Pública (SGP)"
    ],
    correctas: [0]
  },
  {
    id: 3,
    nivel: "Básico",
    bloom: "Recordar",
    texto: "¿Mediante qué norma aprobó la SUNAT la versión 4.6 de la Planilla Mensual de Pagos (PLAME - Formulario Virtual N.° 0601), que incorpora la actualización de la UIT 2026 a S/ 5,500? (Marque la respuesta correcta)",
    opciones: [
      "Resolución de Superintendencia N.° 000016-2026/SUNAT",
      "Decreto Supremo N.° 217-2019-EF",
      "Decreto Legislativo N.° 1412",
      "Decreto Supremo N.° 098-2025-PCM",
      "Directiva N.° 009-2023-CG/SESNC"
    ],
    correctas: [0]
  },
  {
    id: 4,
    nivel: "Básico",
    bloom: "Recordar",
    texto: "Desde la perspectiva del CEPLAN y el SINAPLAN para evaluar los sistemas de información y la gestión pública, ¿cuáles son las tres dimensiones clave del desempeño? (Marque las alternativas correctas)",
    opciones: [
      "Eficiencia",
      "Oportunidad",
      "Calidad",
      "Rentabilidad bursátil",
      "Autonomía arancelaria"
    ],
    correctas: [0, 1, 2]
  },
  {
    id: 5,
    nivel: "Básico",
    bloom: "Recordar",
    texto: "En el marco de la progresividad del Presupuesto por Resultados (PpR), ¿qué características definen a un indicador SMART? (Marque las alternativas correctas)",
    opciones: [
      "Simple y específico",
      "Medible y apropiado",
      "Realista y temporal",
      "Subjetivo e indeterminado",
      "Confidencial y sin línea base"
    ],
    correctas: [0, 1, 2]
  },
  {
    id: 6,
    nivel: "Básico",
    bloom: "Comprender",
    texto: "Respecto a la diferencia entre un informe técnico y un informe administrativo en el sector público, ¿qué afirmaciones son correctas? (Marque las alternativas correctas)",
    opciones: [
      "El informe técnico emite una opinión especializada de la unidad competente sustentada con normas y análisis",
      "El informe administrativo comunica hechos, gestiones o resultados para que la autoridad decida o dé trámite a un asunto",
      "El informe técnico prescinde de conclusiones y recomendaciones",
      "El informe administrativo solo puede ser emitido por el Órgano de Control Institucional",
      "Ninguno de los dos requiere basarse en hechos verificables"
    ],
    correctas: [0, 1]
  },

  // ================= NIVEL INTERMEDIO (Preguntas 7 a 16) =================
  {
    id: 7,
    nivel: "Intermedio",
    bloom: "Comprender",
    texto: "Según los artículos 9, 10 y 13 del Reglamento del SNA (D.S. N.° 217-2019-EF), ¿qué criterios y características rigen la Programación Multianual de Bienes, Servicios y Obras? (Marque las alternativas correctas)",
    opciones: [
      "Se rige por los criterios de flexibilidad, equilibrio y razonabilidad",
      "Se proyecta por un periodo mínimo de tres (3) años",
      "Su producto final es el Cuadro Multianual de Necesidades (CMN), base para elaborar el PAC",
      "Se proyecta únicamente por un trimestre fiscal sin vinculación presupuestal",
      "Permite exceder el presupuesto institucional sin sustento técnico"
    ],
    correctas: [0, 1, 2]
  },
  {
    id: 8,
    nivel: "Intermedio",
    bloom: "Comprender",
    texto: "En la Administración de Bienes Muebles del Reglamento del SNA (artículos 18 y 19), ¿qué enunciados describen correctamente las fases del Almacenamiento y del Proceso de Distribución? (Marque las alternativas correctas)",
    opciones: [
      "El almacenamiento comprende Recepción, Verificación, Internamiento, Registro y Custodia",
      "El proceso de distribución comprende Solicitud, Acondicionamiento, Despacho y Entrega",
      "El almacenamiento se limita a la baja patrimonial, donación y remate directo",
      "La distribución comprende la formulación del PIA, licitación y liquidación tributaria",
      "Ambos procesos operan sin registro en el sistema de control de stock"
    ],
    correctas: [0, 1]
  },
  {
    id: 9,
    nivel: "Intermedio",
    bloom: "Comprender",
    texto: "En la disposición final de bienes muebles e inmuebles (artículos 22 y 26 del D.S. N.° 217-2019-EF), ¿qué diferencia a los actos de administración de los actos de disposición? (Marque las alternativas correctas)",
    opciones: [
      "Los actos de administración (como la afectación en uso o el arrendamiento) no implican traslado de la propiedad del bien",
      "Los actos de disposición (como la donación, transferencia o permuta) sí implican traslado de propiedad y, en bienes muebles, requieren dar de baja previamente al bien",
      "Los actos de administración transfieren definitivamente la propiedad a terceros privados",
      "Los actos de disposición prohíben dar de baja al bien antes de su transferencia",
      "Ambos actos están exentos de inscripción registral cuando recaen sobre bienes inmuebles"
    ],
    correctas: [0, 1]
  },
  {
    id: 10,
    nivel: "Intermedio",
    bloom: "Comprender",
    texto: "¿Cuáles de los siguientes objetivos corresponden a la finalidad de la Planilla Electrónica (T-Registro y PLAME)? (Marque las alternativas correctas)",
    opciones: [
      "Digitalización para reducir los registros físicos",
      "Protección laboral y fiscalización del cumplimiento de obligaciones laborales",
      "Simplificación de las declaraciones y trámites del empleador",
      "Reemplazar el Catálogo Único de Bienes y Servicios de la DGA",
      "Eliminar la retención de impuestos de cuarta y quinta categoría"
    ],
    correctas: [0, 1, 2]
  },
  {
    id: 11,
    nivel: "Intermedio",
    bloom: "Comprender",
    texto: "Según la normativa de la Planilla Electrónica (D.S. N.° 018-2007-TR, R.S. N.° 183-2011/SUNAT y R.S. N.° 000016-2026/SUNAT), ¿quiénes se encuentran entre los sujetos comprendidos obligados a declarar? (Marque las alternativas correctas)",
    opciones: [
      "Empleadores con trabajadores dependientes y entidades con personal en modalidad formativa (practicantes)",
      "Contratantes de servicios que pagan rentas de cuarta categoría y retenedores de impuestos de cuarta y quinta categoría",
      "Empresas que reciben personal de terceros puesto a disposición por otra empresa",
      "Personas naturales sin negocio que únicamente realizan compras de consumo familiar",
      "Únicamente las empresas exportadoras con más de 500 trabajadores"
    ],
    correctas: [0, 1, 2]
  },
  {
    id: 12,
    nivel: "Intermedio",
    bloom: "Aplicar",
    texto: "¿Qué emparejamientos entre dimensión de desempeño del sistema de información y fórmula de indicador son correctos? (Marque las alternativas correctas)",
    opciones: [
      "Eficiencia – Costo por transacción: Costo total / N.° de transacciones",
      "Oportunidad – Cumplimiento de plazo: (Casos dentro del plazo / Casos totales) × 100",
      "Calidad – Exactitud: (Registros correctos / Registros revisados) × 100",
      "Eficiencia – Duplicidad: (Registros duplicados / Registros totales) × 100",
      "Calidad – Tiempo de indisponibilidad: Horas fuera de servicio"
    ],
    correctas: [0, 1, 2]
  },
  {
    id: 13,
    nivel: "Intermedio",
    bloom: "Comprender",
    texto: "Respecto al seguimiento del desempeño y al enfoque del MEF (Manual de Indicadores y Guía de PpR), ¿qué afirmaciones son correctas? (Marque las alternativas correctas)",
    opciones: [
      "El proceso del seguimiento del desempeño comprende cinco etapas: Definición, Construcción, Revisión, Medición y Uso",
      "El MEF evalúa el desempeño presupuestal y operativo mediante cuatro dimensiones: Eficacia, Eficiencia, Calidad y Economía",
      "La Ficha Técnica del Indicador omite el sentido esperado, la fuente de datos y la línea base",
      "Un sistema de información que funciona técnicamente garantiza por sí solo un alto desempeño en gestión pública",
      "El seguimiento del desempeño se limita a recolectar datos sin vincularlos al proceso presupuestario"
    ],
    correctas: [0, 1]
  },
  {
    id: 14,
    nivel: "Intermedio",
    bloom: "Comprender",
    texto: "¿Qué normas respaldan la motivación de actos administrativos, la firma digital y el uso de documentos electrónicos en los informes del Estado? (Marque las alternativas correctas)",
    opciones: [
      "TUO de la Ley N.° 27444 (D.S. 004-2019-JUS): permite motivar actos administrativos apoyándose en informes que la autoridad hace suyos",
      "Ley N.° 27269: otorga a la firma digital validez legal equivalente a la firma manuscrita",
      "D. Leg. 1412, D.S. 029-2021-PCM y D.S. 098-2025-PCM: regulan documentos y expedientes electrónicos, identidad digital, notificaciones y trámites electrónicos",
      "Ley N.° 29733: obliga a publicar sin restricciones los datos personales sensibles en todo informe",
      "D.S. 123-2018-PCM: prohíbe emitir opiniones técnicas a la Secretaría de Gestión Pública"
    ],
    correctas: [0, 1, 2]
  },
  {
    id: 15,
    nivel: "Intermedio",
    bloom: "Comprender",
    texto: "En la estructura estándar de un informe técnico o administrativo del sector público, ¿qué reglas y buenas prácticas deben cumplirse? (Marque las alternativas correctas)",
    opciones: [
      "El objeto plantea la consulta o necesidad en una o dos oraciones, evitando mezclar varios temas",
      "El análisis contrasta los hechos verificables con la norma vigente paso a paso, y las recomendaciones incluyen responsable y plazo",
      "En los antecedentes se debe copiar íntegramente todo el expediente sin orden cronológico",
      "Es recomendable colocar un asunto genérico como 'Informe' para dar flexibilidad al destinatario",
      "Los anexos pueden adjuntarse sin numerarlos ni mencionarlos en el texto"
    ],
    correctas: [0, 1]
  },
  {
    id: 16,
    nivel: "Intermedio",
    bloom: "Aplicar",
    texto: "De acuerdo con los principios de redacción administrativa y la norma de lenguaje claro (ISO 24495-1), ¿qué prácticas mejoran la calidad de un informe público? (Marque las alternativas correctas)",
    opciones: [
      "Usar voz directa, una idea por oración y palabras comunes (claridad y concisión)",
      "Sustentar cada afirmación con cifras, fechas y normas verificables (precisión y objetividad)",
      "Asegurar que las conclusiones se deriven lógicamente del análisis (coherencia)",
      "Emplear rodeos extensos como 'Se procede a poner en conocimiento de su despacho...'",
      "Reemplazar porcentajes verificados por expresiones vagas como 'el presupuesto está muy bajo'"
    ],
    correctas: [0, 1, 2]
  },

  // ================= NIVEL AVANZADO (Preguntas 17 a 20) =================
  {
    id: 17,
    nivel: "Avanzado",
    bloom: "Analizar",
    texto: "Una municipalidad planea desarrollar un aplicativo logístico paralelo al SIGA y, además, desea compartir un local de atención ciudadana con otras dos entidades públicas. Según el D.S. N.° 217-2019-EF, ¿qué reglas son obligatorias? (Marque las alternativas correctas)",
    opciones: [
      "El SIGA es el único sistema oficial y obligatorio que integra la información del SNA e interactúa con el SIAF-RP, OSCE y PERÚ COMPRAS",
      "Las entidades solo pueden destinar fondos públicos al mantenimiento de sus aplicativos existentes; cualquier desarrollo o mejora requiere opinión previa de la DGA",
      "Para compartir un espacio de atención ciudadana, primero debe verificarse que los trámites no puedan prestarse por el MAC o Ventanillas Únicas (evalúa la PCM), obtener opinión de la DGA y firmar un convenio",
      "La entidad puede desarrollar software logístico propio sin opinión de la DGA mientras cuente con recursos propios",
      "Los terrenos obtenidos bajo el Sistema Nacional de Bienes Estatales pasan al SNA antes de iniciar la construcción de la obra"
    ],
    correctas: [0, 1, 2]
  },
  {
    id: 18,
    nivel: "Avanzado",
    bloom: "Analizar",
    texto: "Una municipalidad cuenta con un sistema de licencias que funciona, pero registrar cada solicitud demora 30 minutos, los datos se actualizan cada semana, existen registros duplicados y los funcionarios deben consultar otros sistemas. ¿Qué diagnóstico técnico corresponde? (Marque las alternativas correctas)",
    opciones: [
      "Un sistema puede estar operativo y, sin embargo, presentar bajo desempeño porque no produce información útil para generar valor público",
      "La demora de 30 minutos por solicitud afecta la eficiencia (tiempo de procesamiento) y la actualización semanal refleja baja oportunidad",
      "Los registros duplicados evidencian deficiencias en la dimensión de calidad de los datos",
      "El sistema tiene buen desempeño porque no registra horas de indisponibilidad técnica",
      "Basta medir el indicador de economía del MEF sin evaluar eficiencia, oportunidad ni calidad"
    ],
    correctas: [0, 1, 2]
  },
  {
    id: 19,
    nivel: "Avanzado",
    bloom: "Analizar",
    texto: "Al emitir, notificar y difundir un informe que advierte irregularidades en padrones sociales y obras paralizadas, ¿qué exigencias del marco normativo vigente debe cumplir la entidad? (Marque las alternativas correctas)",
    opciones: [
      "La información de gestión es pública (TUO Ley N.° 27806 y D.S. 007-2024-JUS), pero se deben proteger los datos personales innecesarios (Ley N.° 29733 y D.S. 016-2024-JUS)",
      "Si corresponde a control gubernamental, la Ley N.° 27785 y la Directiva N.° 009-2023-CG/SESNC obligan a implementar las recomendaciones y publicar su estado",
      "Conforme al D.S. 098-2025-PCM, el uso de metadatos estandarizados, gestión documental con número único y firma digital facilita la validez legal y la interoperabilidad entre entidades",
      "La protección de datos personales prohíbe publicar cualquier informe de evaluación o de control en los portales de transparencia",
      "La ausencia de metadatos estandarizados no afecta el intercambio electrónico de documentos entre entidades"
    ],
    correctas: [0, 1, 2]
  },
  {
    id: 20,
    nivel: "Avanzado",
    bloom: "Analizar",
    texto: "La Gerencia de Infraestructura detecta que una obra lleva 60 días paralizada, que INFOBRAS no está actualizado y que el SIAF muestra un avance financiero distinto al físico. Antes de firmar y elevar el informe al gerente municipal, ¿qué verificación y cierre garantizan un informe técnicamente sólido? (Marque la respuesta correcta)",
    opciones: [
      "Contrastar cifras directamente en SIAF e INFOBRAS, verificar la vigencia de la base legal, evitar datos personales innecesarios y cerrar con conclusiones alineadas al objeto y recomendaciones con responsable y plazo",
      "Emitir conclusiones generales sin citar la base legal vigente y dejar las recomendaciones abiertas sin plazo ni responsable",
      "Copiar todo el expediente técnico de la obra en los antecedentes y basarse únicamente en reportes verbales sin revisar SIAF ni INFOBRAS",
      "Omitir la diferencia entre el avance físico y financiero para evitar observaciones del Órgano de Control Institucional",
      "Enviar el informe sin firma digital ni numeración única para acelerar el trámite administrativo"
    ],
    correctas: [0]
  }
];
