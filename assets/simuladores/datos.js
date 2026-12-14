/* Contenido del simulador. Signo: 'ok' congruente, 'rev' revisar, 'no' incongruente. */
window.SIM = {
  caso: 'Los alumnos de una licenciatura en educación entregan sus tareas, pero participan poco en los foros de Moodle. Tienes un semestre, docentes dispuestos a colaborar y la posibilidad de solicitar autorización para consultar registros de la plataforma.',
  rutas: {
    A: { nombre: 'Cualitativa', supuesto: 'Supón que en las entrevistas aparecen temor a ser juzgado y foros que se viven como un trámite.', pregunta: '¿Cómo viven y explican los estudiantes su participación en los foros?' },
    B: { nombre: 'Cuantitativa', supuesto: 'Supón que obtienes una correlación positiva y moderada entre presencia docente percibida y participación.', pregunta: '¿Qué relación hay entre la presencia docente percibida y la participación en los foros?' },
    C: { nombre: 'Mixta', supuesto: 'Supón que la presencia docente se asocia con la participación y que las entrevistas hablan de falta de respuesta a los mensajes.', pregunta: '¿Qué factores se asocian con la participación y cómo explican los estudiantes esa relación?' }
  },
  estaciones: [
    { id: 'objetivo', nombre: 'Objetivo', reto: '¿Qué objetivo responde a tu pregunta?', fichas: ['objetivo', 'causalidad'] },
    { id: 'alcance', nombre: 'Alcance', reto: '¿Hasta dónde quieres llegar?', fichas: ['alcance', 'correlacion'] },
    { id: 'diseno', nombre: 'Diseño', reto: '¿Cómo vas a organizar el estudio?', fichas: ['diseno', 'estudio-caso', 'no-experimental', 'secuencial'] },
    { id: 'participantes', nombre: 'Participantes', reto: '¿Con quién vas a trabajar?', fichas: ['muestreo', 'potencia', 'saturacion'] },
    { id: 'instrumentos', nombre: 'Instrumentos', reto: '¿Cómo vas a obtener los datos?', fichas: ['entrevista', 'escala', 'registros'] },
    { id: 'calidad', nombre: 'Calidad', reto: '¿Cómo vas a cuidar el rigor?', fichas: ['validez', 'alfa', 'credibilidad'] },
    { id: 'analisis', nombre: 'Análisis', reto: '¿Qué harás con los datos?', fichas: ['tematico', 'correlacion', 'integracion'] },
    { id: 'etica', nombre: 'Ética', reto: 'Antes de recoger datos, ¿qué haces?', fichas: ['consentimiento', 'registros'] },
    { id: 'conclusion', nombre: 'Conclusión', reto: '¿Qué puedes afirmar con esos resultados?', fichas: ['causalidad', 'generalizacion'] }
  ],
  opciones: {
    objetivo: {
      A: [
        ['Comprender las experiencias y los significados que los estudiantes dan a su participación en los foros.', 'ok', 'Pregunta cómo viven y explican algo, así que el objetivo es comprender.'],
        ['Determinar el impacto de la motivación en el número de mensajes publicados.', 'no', 'Cambiaste de pregunta. Ahora mides un efecto, y la tuya busca significados.'],
        ['Conocer la participación de los estudiantes.', 'rev', 'Es demasiado amplio. Falta decir qué quieres comprender de esa participación.']
      ],
      B: [
        ['Determinar la asociación entre la presencia docente percibida y la participación en los foros.', 'ok', 'Nombra las dos variables y la relación que vas a examinar.'],
        ['Determinar el impacto de la presencia docente en la participación.', 'no', '"Impacto" promete una causa. Con una sola medición y sin intervención no puedes demostrarla.'],
        ['Analizar cómo influye la presencia docente en la participación.', 'rev', '"Influye" sugiere causa. Algunos modelos explicativos lo usan, pero debes justificarlo y reconocer el límite.']
      ],
      C: [
        ['Medir factores asociados con la participación y después explicar esas asociaciones desde la voz de los estudiantes.', 'ok', 'Incluye las dos fases y muestra para qué sirve la segunda.'],
        ['Describir cuántos mensajes publica cada estudiante.', 'no', 'Deja fuera las dos partes de tu pregunta: la asociación y la explicación.'],
        ['Aplicar una encuesta y hacer entrevistas sobre los foros.', 'no', 'Eso describe técnicas, no un objetivo.']
      ]
    },
    alcance: {
      A: [
        ['Exploratorio o descriptivo interpretativo.', 'ok', 'Buscas entender un fenómeno en su contexto, sin medir relaciones entre variables.'],
        ['Correlacional.', 'no', 'Para correlacionar necesitas variables medidas, y tu pregunta va sobre significados.'],
        ['Explicativo causal.', 'no', 'El alcance causal exige un diseño que permita descartar otras explicaciones.']
      ],
      B: [
        ['Correlacional.', 'ok', 'Quieres saber si dos variables se mueven juntas.'],
        ['Descriptivo.', 'rev', 'Describir cada variable ayuda, pero no responde si hay relación entre ellas.'],
        ['Explicativo causal.', 'no', 'Con una sola medición y sin controlar otras explicaciones no puedes sostener una causa.']
      ],
      C: [
        ['Correlacional en la primera fase e interpretativo en la segunda.', 'ok', 'Cada fase tiene su alcance y juntas responden la pregunta.'],
        ['Solo descriptivo.', 'no', 'No alcanza para hablar de factores asociados ni de explicaciones.'],
        ['Experimental.', 'no', 'No vas a asignar condiciones ni a intervenir.']
      ]
    },
    diseno: {
      A: [
        ['Estudio de caso del grupo y sus foros.', 'ok', 'Permite estudiar a fondo un caso delimitado, con varias fuentes.'],
        ['Estudio cualitativo descriptivo.', 'ok', 'Es válido cuando buscas describir experiencias cercanas a como las cuentan.'],
        ['No experimental, transversal, correlacional.', 'no', 'Es un diseño cuantitativo y no responde una pregunta sobre significados.'],
        ['Cuasiexperimento con grupo de control.', 'no', 'Sirve para evaluar una intervención, y aquí no hay ninguna.']
      ],
      B: [
        ['No experimental, transversal, correlacional.', 'ok', 'Mides en un momento, sin manipular, y examinas la relación.'],
        ['Cuasiexperimento sin intervención definida.', 'no', 'Un cuasiexperimento necesita una intervención que comparar.'],
        ['Estudio de caso narrativo.', 'no', 'No responde una pregunta sobre la relación entre variables.']
      ],
      C: [
        ['Explicativo secuencial: primero cuantitativo y después cualitativo.', 'ok', 'Los números muestran qué se asocia y las entrevistas ayudan a explicarlo.'],
        ['Exploratorio secuencial: primero entrevistas y después encuesta.', 'rev', 'Es un diseño legítimo, sobre todo para construir un instrumento. Tu pregunta pide explicar asociaciones, y eso va mejor en el orden inverso.'],
        ['Dos estudios independientes que se publican juntos.', 'no', 'Sin integración no es un diseño mixto.']
      ]
    },
    participantes: {
      A: [
        ['Muestreo intencional con estudiantes de alta y baja participación, hasta tener información suficiente.', 'ok', 'Buscas casos ricos y contrastantes, no representatividad estadística.'],
        ['Los 8 estudiantes más participativos.', 'rev', 'Pierdes justo las voces de quienes casi no participan.'],
        ['Una muestra probabilística de toda la universidad.', 'no', 'No corresponde a la profundidad que buscas ni al caso delimitado.']
      ],
      B: [
        ['Todo el alumnado disponible, con al menos 85 respuestas completas.', 'ok', 'Como aproximación para una correlación de Pearson, detectar r = .30 con potencia .80 y alfa .05 bilateral requiere cerca de 85 casos. Recalcula según tu análisis.'],
        ['Un grupo de 20 estudiantes.', 'rev', 'Con tan pocos casos, una relación moderada puede pasar inadvertida.'],
        ['8 estudiantes elegidos por conveniencia.', 'no', 'No permiten estimar la relación con una precisión útil.']
      ],
      C: [
        ['Encuesta a todo el alumnado disponible y después entrevistas a casos elegidos según sus resultados.', 'ok', 'La segunda muestra nace de la primera, y eso conecta las fases.'],
        ['Encuesta a un grupo y entrevistas a personas de otra carrera.', 'no', 'Las entrevistas no podrían explicar los resultados de la encuesta.'],
        ['Entrevistas a los primeros que acepten, sin mirar la encuesta.', 'rev', 'Es posible, pero desaprovechas el enlace que da sentido al diseño.']
      ]
    },
    instrumentos: {
      A: [
        ['Entrevista semiestructurada o grupo focal con guion.', 'ok', 'Deja que cada persona explique con sus palabras y permite profundizar.'],
        ['Solo registros de acceso y conteo de mensajes en Moodle.', 'no', 'Los registros muestran cuánto participan, no por qué.'],
        ['Cuestionario cerrado de sí y no.', 'no', 'Limita las respuestas y apenas deja ver significados.']
      ],
      B: [
        ['Escala de presencia docente adaptada y conteo de participaciones en Moodle.', 'ok', 'Cada variable tiene una medida definida.'],
        ['Una escala traducida por ti, aplicada sin probarla.', 'rev', 'Falta evidencia de que mida lo mismo en tu población.'],
        ['Una pregunta abierta: ¿por qué participas poco?', 'no', 'No mide ninguna de las dos variables de tu pregunta.']
      ],
      C: [
        ['Escala y registros en la fase 1, entrevista construida con esos resultados en la fase 2.', 'ok', 'La entrevista pregunta por lo que los números no explican.'],
        ['Guion de entrevista cerrado antes de ver la encuesta.', 'rev', 'Puedes redactar una base, pero ajústala según los resultados.'],
        ['Solo la encuesta, con una pregunta abierta al final.', 'rev', 'Aporta pistas, pero rara vez da la profundidad de una fase cualitativa.']
      ]
    },
    calidad: {
      A: [
        ['Triangular fuentes, revisar interpretaciones con participantes y registrar tus decisiones.', 'ok', 'Son estrategias de credibilidad y confirmabilidad.'],
        ['Calcular el alfa de Cronbach del guion de entrevista.', 'no', 'El alfa estima la consistencia interna de una escala, no la calidad de una entrevista.'],
        ['Entrevistar a más personas para que sea representativo.', 'no', 'La calidad cualitativa no depende de la representatividad estadística.']
      ],
      B: [
        ['Juicio de expertos, prueba piloto, evidencias de validez y confiabilidad en tu muestra.', 'ok', 'Cubre lo que mide el instrumento y con qué consistencia.'],
        ['Reportar solo el alfa de Cronbach del estudio original.', 'rev', 'La confiabilidad se estima con tus propios datos.'],
        ['Con un alfa alto ya queda demostrada la validez.', 'no', 'Consistencia interna y validez no son lo mismo.']
      ],
      C: [
        ['Criterios propios de cada fase y explicación de cómo se conectan los resultados.', 'ok', 'Cuida cada parte y también la integración.'],
        ['Usar solo criterios cuantitativos porque son más objetivos.', 'no', 'La fase cualitativa tiene sus propios criterios de rigor.'],
        ['Cuidar cada fase por separado, sin hablar de su unión.', 'rev', 'Falta justificar la integración.']
      ]
    },
    analisis: {
      A: [
        ['Análisis temático: codificar, construir temas y revisarlos contra los datos.', 'ok', 'Identifica patrones de significado.'],
        ['Contar las palabras que más se repiten y llamarlas temas.', 'no', 'Una frecuencia de palabras no es un patrón de significado.'],
        ['Correlación de Pearson.', 'no', 'No tienes variables numéricas que correlacionar.']
      ],
      B: [
        ['Descriptivos y gráfica de la relación. Elegir Pearson o Spearman según su forma, los valores extremos y los empates.', 'ok', 'Eliges la prueba después de mirar cómo se comportan tus datos.'],
        ['Correlación de Pearson sin revisar la distribución.', 'rev', 'Los conteos de mensajes suelen tener asimetría y casos extremos.'],
        ['Análisis temático de los conteos.', 'no', 'El análisis temático trabaja con significados, no con conteos.']
      ],
      C: [
        ['Analizar cada fase y después integrar en una tabla conjunta qué explica qué.', 'ok', 'La integración produce la respuesta mixta.'],
        ['Presentar dos capítulos de resultados sin relacionarlos.', 'no', 'Dos análisis separados no responden una pregunta mixta.'],
        ['Convertir las entrevistas en porcentajes y descartar los testimonios.', 'rev', 'Cuantificar códigos puede ayudar, pero pierdes la explicación que buscabas.']
      ]
    },
    etica: {
      todas: [
        ['Pedir aval ético y autorización, obtener consentimiento informado y proteger la identidad.', 'ok', 'Los datos se recogen después del aval y del consentimiento.'],
        ['Descargar los registros de Moodle porque ya eres docente.', 'no', 'Tener acceso para enseñar no autoriza usar los datos para investigar.'],
        ['Que el docente del grupo entreviste a sus alumnos antes de calificar.', 'rev', 'Puede haber presión para contestar o para quedar bien. Usa otra persona o espera al cierre.']
      ]
    },
    conclusion: {
      A: [
        ['Así experimentan y explican la participación estas personas en este contexto.', 'ok', 'Es fiel a tu diseño. El lector juzga si se parece a su contexto.'],
        ['Todos los universitarios participan poco por la misma razón.', 'no', 'Un caso con muestreo intencional no sostiene esa generalización.'],
        ['La falta de confianza causa la baja participación.', 'no', 'Un testimonio puede señalar una razón percibida, no demostrar una causa general.']
      ],
      B: [
        ['La presencia docente percibida se asocia con la participación en esta muestra.', 'ok', 'Reporta también la magnitud y el intervalo de confianza.'],
        ['La presencia docente provoca más participación.', 'no', 'Una correlación no demuestra causa. También puede ocurrir al revés o por un tercer factor.'],
        ['Si la correlación no es significativa, queda probado que no hay relación.', 'no', 'La falta de significación no prueba ausencia de relación.']
      ],
      C: [
        ['Estos factores se asocian con la participación y los estudiantes ofrecen estas explicaciones.', 'ok', 'Une ambas fases sin prometer más de lo que permiten.'],
        ['Las entrevistas demuestran que los factores de la encuesta son la causa.', 'no', 'Las explicaciones enriquecen la lectura, pero no convierten una asociación en causa.'],
        ['Los resultados valen para cualquier escuela porque se usaron dos métodos.', 'no', 'Usar dos métodos no vuelve representativa a la muestra.']
      ]
    }
  },
  fichas: {
    'pregunta': ['Pregunta de investigación', 'Lo que quieres saber. De ella salen el objetivo, el alcance y el diseño.', '"¿Cómo viven..." pide comprender. "¿Qué relación..." pide medir.', ['objetivo', 'diseno'], [1]],
    'objetivo': ['Objetivo', 'La acción que harás para responder la pregunta. Su verbo compromete el diseño.', 'Comprender, describir, asociar o evaluar no prometen lo mismo.', ['pregunta', 'alcance', 'causalidad'], [2]],
    'alcance': ['Alcance', 'Hasta dónde llegará el estudio: explorar, describir, relacionar o explicar.', 'Saber si dos variables se relacionan es un alcance correlacional.', ['objetivo', 'correlacion', 'diseno'], [2]],
    'diseno': ['Diseño', 'El plan que organiza participantes, momentos, datos y análisis.', 'Se elige por la pregunta, no por gusto ni por el programa que sabes usar.', ['estudio-caso', 'no-experimental', 'secuencial'], [1]],
    'estudio-caso': ['Estudio de caso', 'Indagación a fondo de un caso delimitado en su contexto, con varias fuentes.', 'Un grupo y sus foros durante un semestre.', ['entrevista', 'credibilidad', 'generalizacion'], [7]],
    'no-experimental': ['Diseño no experimental', 'Observa las variables como ocurren, sin manipularlas.', 'Medir una vez la presencia docente percibida y la participación.', ['correlacion', 'causalidad', 'escala'], [2]],
    'secuencial': ['Explicativo secuencial', 'Diseño mixto en dos fases: primero cuantitativa y después cualitativa para explicar.', 'La encuesta señala un grupo que casi no participa y lo entrevistas.', ['integracion', 'muestreo'], [3]],
    'correlacion': ['Correlación', 'Mide cuánto se mueven juntas dos variables. No dice cuál provoca a cuál.', 'Spearman trabaja con rangos y resiste mejor los valores extremos.', ['causalidad', 'potencia'], [2]],
    'causalidad': ['Causalidad', 'Afirmar causa exige orden en el tiempo, asociación y descartar otras explicaciones.', 'Quizá quien ya participa mucho percibe más al docente.', ['correlacion', 'no-experimental'], [1]],
    'muestreo': ['Muestreo', 'La forma de elegir participantes. Puede buscar representar o buscar casos ricos en información.', 'Intencional para comprender, probabilístico para estimar en una población.', ['saturacion', 'potencia', 'generalizacion'], [1]],
    'potencia': ['Potencia estadística', 'Probabilidad de detectar una relación que sí existe.', 'Con Pearson, r = .30, potencia .80 y alfa .05 bilateral, cerca de 85 casos. Otros análisis o datos agrupados cambian la cifra.', ['correlacion', 'muestreo'], [8]],
    'saturacion': ['Información suficiente', 'Datos con riqueza y diversidad bastantes para responder la pregunta. La saturación es un criterio posible, no un requisito universal.', 'Se argumenta con el análisis y los objetivos.', ['muestreo', 'entrevista'], [1]],
    'entrevista': ['Entrevista semiestructurada', 'Conversación con guion flexible que permite profundizar.', '"Cuéntame la última vez que quisiste escribir en el foro y no lo hiciste".', ['tematico', 'credibilidad'], [1]],
    'escala': ['Escala', 'Conjunto de reactivos que mide un constructo.', 'La presencia docente forma parte del modelo de Comunidad de Indagación.', ['validez', 'alfa'], [5, 6]],
    'registros': ['Registros de Moodle', 'Huella de lo que ocurre en la plataforma: accesos, mensajes y fechas.', 'Publicar un mensaje y solo abrir el foro son acciones distintas, cuéntalas por separado. Ninguna dice lo que significó para la persona.', ['consentimiento', 'entrevista'], []],
    'validez': ['Validez', 'Evidencia de que las interpretaciones de las puntuaciones son adecuadas.', 'El juicio de expertos aporta evidencia de contenido.', ['escala', 'alfa'], [2]],
    'alfa': ['Alfa de Cronbach', 'Estimación de la consistencia interna de una escala. No prueba validez.', 'Un alfa alto puede venir de reactivos casi repetidos.', ['escala', 'validez'], [2]],
    'credibilidad': ['Credibilidad', 'Confianza en que la interpretación cualitativa es fiel a los datos.', 'Triangular, devolver interpretaciones y registrar decisiones.', ['tematico', 'estudio-caso'], [9]],
    'tematico': ['Análisis temático', 'Procedimiento para identificar y revisar patrones de significado.', '"Miedo a que mi opinión se vea simple" puede ser parte de un tema.', ['entrevista', 'credibilidad'], [4]],
    'integracion': ['Integración', 'Conectar resultados cuantitativos y cualitativos para producir una respuesta conjunta.', 'Una tabla que cruza cada factor con lo que dicen los estudiantes.', ['secuencial'], [3]],
    'consentimiento': ['Consentimiento informado', 'Aceptación libre, después de saber para qué se usarán los datos y con qué riesgos.', 'Poder negarse sin que afecte la calificación.', ['registros', 'entrevista'], [1]],
    'generalizacion': ['Generalización', 'Extender resultados más allá de quienes participaron. Depende de cómo se eligieron.', 'En lo cualitativo se habla de transferibilidad.', ['muestreo', 'credibilidad'], [9]]
  },
  fuentes: {
    1: 'Creswell, J. W., y Creswell, J. D. (2018). Research design (5.ª ed.). SAGE.',
    2: 'Hernández-Sampieri, R., y Mendoza, C. P. (2018). Metodología de la investigación: las rutas cuantitativa, cualitativa y mixta. McGraw-Hill.',
    3: 'Creswell, J. W., y Plano Clark, V. L. (2018). Designing and conducting mixed methods research (3.ª ed.). SAGE.',
    4: 'Braun, V., y Clarke, V. (2006). Using thematic analysis in psychology. Qualitative Research in Psychology, 3(2), 77-101. https://doi.org/10.1191/1478088706qp063oa',
    5: 'Garrison, D. R., Anderson, T., y Archer, W. (2000). Critical inquiry in a text-based environment. The Internet and Higher Education, 2(2-3), 87-105. https://doi.org/10.1016/S1096-7516(00)00016-6',
    6: 'Arbaugh, J. B., Cleveland-Innes, M., Diaz, S. R., Garrison, D. R., Ice, P., Richardson, J. C., y Swan, K. P. (2008). Developing a community of inquiry instrument. The Internet and Higher Education, 11(3-4), 133-136. https://doi.org/10.1016/j.iheduc.2008.06.003',
    7: 'Yin, R. K. (2018). Case study research and applications (6.ª ed.). SAGE.',
    8: 'Cohen, J. (1988). Statistical power analysis for the behavioral sciences (2.ª ed.). Lawrence Erlbaum.',
    9: 'Lincoln, Y. S., y Guba, E. G. (1985). Naturalistic inquiry. SAGE.'
  }
};
