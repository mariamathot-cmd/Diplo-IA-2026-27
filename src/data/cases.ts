import type { CaseScenario } from '../types';

export const CASES: CaseScenario[] = [
  {
    id: 'caso-1-san-pedro',
    number: 1,
    title: 'Fracciones entre la chacra y el pizarrón',
    shortTitle: 'Cálculo yerbatero y fracciones',
    location: 'San Pedro / Oberá, Misiones',
    contextLabel: 'Escuela primaria rural plurigrado',
    difficulty: 'Inicial',
    theoreticalAxis: 'Conceptos cotidianos vs. científicos · Continuidad y ruptura (Vigotski)',
    narrative: [
      { text: 'En un 5.º grado rural plurigrado, varios chicos colaboran por la tarde pesando ' },
      { text: 'raídos de hoja verde de yerba mate', highlight: true },
      { text: ' y calculan mentalmente mitades, cuartos de arroba y repartos exactos entre cuadrillas. Sin embargo, al abrir el cuaderno para resolver ' },
      { text: 'operaciones con fracciones escritas (3/4 + 1/2)', highlight: true },
      { text: ', se bloquean y dicen que "eso no entienden".' }
    ],
    culturalNote:
      'El saber matemático construido en la chacra es una riqueza cognitiva real y punto de partida legítimo; no representa un déficit sino un concepto cotidiano vigoroso.',
    phase1: {
      instruction:
        'Ubicá cada tarjeta en el círculo que corresponda para diagnosticar las zonas de desarrollo del grupo.',
      hasDistractor: false,
      cards: [
        {
          id: 'c1-zdr',
          label: 'Calcular mentalmente mitades y cuartos de kilos al repartir hoja verde en la chacra.',
          targetZone: 'zdr',
          feedbackIfMisplaced: {
            zdp: 'Pensá en el criterio retrospectivo de Vigotski: si ya lo resuelven solos y con soltura en la chacra antes de tu intervención, ¿es un "capullo" en maduración o un "fruto" consolidado?',
            potencial: '¿Necesitan ayuda docente hoy para calcular mitades de kilos en la chacra, o ya lo dominan de forma autónoma?'
          }
        },
        {
          id: 'c1-zdp',
          label: 'Traducir medidas conocidas de la chacra a representaciones gráficas y simbólicas de fracciones con guía docente.',
          targetZone: 'zdp',
          feedbackIfMisplaced: {
            zdr: 'Todavía se traban al pasar a la notación escrita cuando están solos. ¿Qué papel juega acá la mediación del docente y los signos?',
            potencial: 'Aquí aparece el espacio exacto de mediación compartida ("con guía docente"). ¿Dónde ubicás el trabajo conjunto interpsicológico?'
          }
        },
        {
          id: 'c1-pot',
          label: 'Resolver de manera autónoma situaciones problemáticas con suma y equivalencia de fracciones en notación escolar.',
          targetZone: 'potencial',
          feedbackIfMisplaced: {
            zdr: 'Hoy dicen que "no entienden" la notación escolar cuando trabajan sin ayuda. ¿Eso ya es real o es hacia donde proyectamos el aprendizaje?',
            zdp: 'Esta formulación describe la autonomía futura sin andamiaje inmediato. ¿Qué círculo representa la meta prospectiva?'
          }
        }
      ],
      hints: [
        'Preguntate primero: ¿qué logran hacer los chicos sin ayuda hoy mismo, aunque sea fuera de la escuela?',
        'Buscá en qué tarjeta aparece un instrumento mediador (gráficos, puente con medidas conocidas) junto al acompañamiento docente.',
        'Recordá la metáfora vigotskiana: el Nivel Real mira los "frutos" ya maduros; el Potencial proyecta la autonomía futura tras la internalización.'
      ],
      guidedAnalysis: [
        '1. Zona de Desarrollo Real (Fruto): Es lo que el grupo ya domina solo. En este caso, el cálculo mental cotidiano con kilos y mitades de hoja verde.',
        '2. Zona de Desarrollo Próximo (Capullo): Es el espacio relacional donde conectás ese saber cotidiano con gráficos y símbolos matemáticos mediante tu guía.',
        '3. Nivel de Desarrollo Potencial (Horizonte): Es lo que podrán hacer solos mañana (sumar fracciones en notación escolar) una vez internalizado el puente.'
      ]
    },
    phase2: {
      criticalIncident:
        'Durante la actividad, Lucas mira la cuenta "1/2 + 1/4" en el pizarrón y murmura bajito: "Profe, a mí no me sale esto de los números de arriba y abajo".',
      options: [
        {
          id: 'c1-opt-a',
          label: 'Escribirle la regla del denominador común en el pizarrón y darle diez cuentas iguales para que practique.',
          isBest: false,
          theoreticalTag: 'Instrucción abstracta sin anclaje',
          feedback:
            'Al presentar una regla formal desconectada del sentido cotidiano, la notación queda como un signo vacío que no dialoga con lo que Lucas ya domina.',
          followUpQuestion:
            'Si sustituís el saber de la chacra por la fórmula del pizarrón sin tender un puente, ¿qué pasa según Vigotski con la continuidad entre conceptos cotidianos y científicos?'
        },
        {
          id: 'c1-opt-b',
          label: 'Proponerle dibujar dos bolsas de yerba (media arroba y un cuarto) junto a una compañera y anotar juntos cómo se escribe esa parte.',
          isBest: true,
          theoreticalTag: 'Andamiaje situado + doble formación',
          feedback:
            'Recuperaste la ZDR de Lucas (medidas de la chacra), introdujiste un mediador gráfico en el plano interpsicológico con una par y tendiste el puente hacia el concepto científico.',
          followUpQuestion:
            '¿En qué momento empezarías a retirar el dibujo de las bolsas para favorecer el traspaso gradual de responsabilidad que describe Bruner?'
        },
        {
          id: 'c1-opt-c',
          label: 'Decirle "probá solo un rato más hasta que te salga, así aprendés a pensar por tu cuenta".',
          isBest: false,
          theoreticalTag: 'Abandono sin andamiaje',
          feedback:
            'Dejarlo solo frente a un sistema simbólico nuevo confunde autonomía con soledad pedagógica: la ZDP exige mediación contingente.',
          followUpQuestion:
            'Según la Ley de Doble Formación de Vigotski, ¿puede una función simbólica escolar volverse intrapsicológica si antes no hubo un espacio interpsicológico de apoyo?'
        },
        {
          id: 'c1-opt-d',
          label: 'Resolverle la cuenta completa en su carpeta para que no se frustre y pueda copiar el resultado.',
          isBest: false,
          theoreticalTag: 'Sustitución de la agencia',
          feedback:
            'Hacer la tarea por el estudiante elimina la tensión productiva de la ZDP y bloquea la apropiación activa del signo matemático.',
          followUpQuestion:
            '¿Cómo distinguirías ayudar a que Lucas construya sentido de resolverle mecánicamente el ejercicio?'
        }
      ],
      consignaPrompt:
        'Escribí brevemente la pregunta o consigna oral concreta que le dirías a Lucas en ese momento para abrir su ZDP:',
      consignaPlaceholder:
        'Ej: "Lucas, si juntamos medio kilo de yerba con un cuarto más en la balanza, ¿cuánto..."',
      consignaFallback:
        'Tu consigna busca tender un puente verbal desde la experiencia en la balanza hacia la escritura fraccionaria. Preguntate: ¿invita a Lucas a razonar en voz alta antes de escribir el símbolo?'
    },
    phase3: {
      metacognitionPrompt:
        '¿Qué cambió en tu mirada sobre lo que Lucas "ya sabe" al pensar la ZDR desde los saberes de la chacra?',
      theoreticalSheet: {
        title: 'Conceptos cotidianos y científicos en la ZDP',
        authors: 'L. Vigotski · R. Baquero',
        summary:
          'Los conceptos cotidianos nacen en la experiencia concreta y están cargados de sentido vital; los conceptos científicos aportan sistematicidad y conciencia reflexiva. La enseñanza potente no reemplaza unos por otros: construye un puente ascendente y descendente dentro de la ZDP.',
        quote:
          'Lo que el niño es capaz de hacer hoy con ayuda de los adultos, lo podrá hacer mañana por sí solo.',
        quoteAuthor: 'Lev S. Vigotski (1978)'
      }
    }
  },
  {
    id: 'caso-2-frontera',
    number: 2,
    title: 'Voces de frontera al planificar un relato',
    shortTitle: 'Bilingüismo y escritura narrativa',
    location: 'Bernardo de Irigoyen / Andresito, Misiones',
    contextLabel: 'Escuela primaria en zona de frontera',
    difficulty: 'Inicial',
    theoreticalAxis: 'Lenguaje como organizador del pensamiento · Sentido vs. significado',
    narrative: [
      { text: 'En 6.º grado de una escuela de frontera, los estudiantes alternan con fluidez entre ' },
      { text: 'español, portuñol y giros del guaraní', highlight: true },
      { text: ' en sus casas. Al narrar oralmente leyendas locales sostienen tramas ricas y expresivas, pero al recibir la consigna de ' },
      { text: 'escribir un texto narrativo escolar', highlight: true },
      { text: ', dejan la hoja casi en blanco por temor a "escribir mal".' }
    ],
    culturalNote:
      'El repertorio plurilingüe de frontera (español-portuñol-guaraní) amplía la sensibilidad expresiva. El desafío didáctico no es "corregir un habla defectuosa", sino andamiar el pasaje hacia la planificación escrita.',
    phase1: {
      instruction:
        'Clasificá los momentos del proceso de escritura narrativa según las zonas vigotskianas.',
      hasDistractor: false,
      cards: [
        {
          id: 'c2-zdr',
          label: 'Narrar oralmente con fluidez relatos familiares y leyendas del monte combinando recursos de su repertorio lingüístico.',
          targetZone: 'zdr',
          feedbackIfMisplaced: {
            zdp: 'La narración oral expresiva ya ocurre sin asistencia docente. ¿Eso forma parte del punto de partida consolidado o de lo que aún requiere andamiaje?',
            potencial: '¿Es un objetivo futuro o una capacidad viva que los chicos ya despliegan hoy al hablar?'
          }
        },
        {
          id: 'c2-zdp',
          label: 'Organizar la secuencia de ideas (inicio, nudo y desenlace) en un borrador oral grabado o esquema visual compartido antes de redactar.',
          targetZone: 'zdp',
          feedbackIfMisplaced: {
            zdr: 'Justamente el bloqueo aparece al tener que planificar la escritura por su cuenta. El esquema compartido o audio previo funciona como andamio mediador.',
            potencial: 'Fijate que acá hay un instrumento cultural intermedio (esquema/audio compartido) asistiendo la transición.'
          }
        },
        {
          id: 'c2-pot',
          label: 'Planificar, redactar y revisar de forma autónoma un texto narrativo completo respetando el registro escrito escolar.',
          targetZone: 'potencial',
          feedbackIfMisplaced: {
            zdr: 'Hoy dejan la hoja en blanco cuando enfrentan la escritura sin mediación. ¿Por qué no podría ser todavía su ZDR?',
            zdp: 'Aquí no hay andamio explícito; describe el horizonte de autonomía cuando ya hayan internalizado la planificación.'
          }
        }
      ],
      hints: [
        'Diferenciá entre el dominio del relato oral (lo que ya traen) y la planificación escrita (donde aparece la traba).',
        '¿Qué herramienta mediadora permite que el lenguaje oral organice primero el pensamiento antes de pasar al papel?',
        'El Nivel Potencial describe la producción y revisión escrita autónoma como meta formativa.'
      ],
      guidedAnalysis: [
        '1. ZDR (Fruto): La competencia narrativa oral y su riqueza expresiva plurilingüe ya están disponibles.',
        '2. ZDP (Capullo): Usar el habla y esquemas compartidos (audio previo, punteo en parejas) como organizadores simbólicos entre la oralidad y el texto escrito.',
        '3. Nivel Potencial (Horizonte): Producir y revisar textos narrativos escolares de forma independiente.'
      ]
    },
    phase2: {
      criticalIncident:
        'Mariela borra por tercera vez su primer renglón y dice: "Seño, en mi cabeza yo sé cómo contar la historia del pombero, pero cuando escribo me sale mezclado con portuñol y está todo mal".',
      options: [
        {
          id: 'c2-opt-a',
          label: 'Prohibir palabras de frontera desde el inicio y pedirle que copie un modelo de cuento del manual para fijar "buen castellano".',
          isBest: false,
          theoreticalTag: 'Negación del sentido personal',
          feedback:
            'Desautorizar su lengua vital corta la relación entre el sentido subjetivo y la palabra escrita, aumentando la inhibición.',
          followUpQuestion:
            'Si silenciamos el repertorio lingüístico del hogar en el aula, ¿qué ocurre con el lenguaje como herramienta psicológica organizadora del pensamiento?'
        },
        {
          id: 'c2-opt-b',
          label: 'Validar su relato oral y proponerle armar primero un punteo de tres momentos o grabar su historia en voz alta para luego pasarla al borrador escrito juntas.',
          isBest: true,
          theoreticalTag: 'Mediación semiótica + lenguaje organizador',
          feedback:
            'Distinguiste la planificación narrativa (en la ZDP) de la corrección ortográfica final, usando la oralidad como andamio legítimo para organizar el pensamiento escrito.',
          followUpQuestion:
            '¿Cómo negociarías con Mariela, recién en una segunda instancia de revisión, el pasaje del borrador plurilingüe al registro escolar estándar?'
        },
        {
          id: 'c2-opt-c',
          label: 'Decirle que escriba cualquier cosa sin importar la estructura porque lo único valioso es expresarse libremente.',
          isBest: false,
          theoreticalTag: 'Renuncia a la enseñanza escolar',
          feedback:
            'Acompañar afectivamente es necesario, pero renunciar a enseñar la planificación del registro escrito priva a Mariela de apropiarse de un instrumento cultural poderoso.',
          followUpQuestion:
            '¿Cómo equilibrarías el respeto por su voz de frontera con el derecho a apropiarse de la escritura académica?'
        },
        {
          id: 'c2-opt-d',
          label: 'Dictarle oración por oración desde el escritorio mientras ella transcribe.',
          isBest: false,
          theoreticalTag: 'Control unilateral docente',
          feedback:
            'El dictado directo convierte al estudiante en copista y cancela la función planificadora de su propio pensamiento.',
          followUpQuestion:
            '¿Quién está ejerciendo la función ejecutiva y creativa si el docente dicta cada frase?'
        }
      ],
      consignaPrompt:
        'Redactá la breve intervención verbal que le dirías a Mariela para destrabar el miedo a la hoja en blanco:',
      consignaPlaceholder:
        'Ej: "Mariela, tu historia oral está buenísima. Probemos primero anotar tres palabras clave..."',
      consignaFallback:
        'Es clave separar el momento de crear y planificar del momento de corregir la forma. ¿Tu consigna habilita que el borrador conserve sus ideas antes de pulir el registro?'
    },
    phase3: {
      metacognitionPrompt:
        '¿De qué manera el lenguaje oral puede funcionar como puente (y no como obstáculo) en la alfabetización avanzada en zonas de frontera?',
      theoreticalSheet: {
        title: 'Lenguaje, sentido y significado en contextos plurilingües',
        authors: 'L. Vigotski · J. Bruner',
        summary:
          'Para Vigotski, el significado es la zona estable y social de la palabra, mientras el sentido reúne todas las vivencias afectivas y culturales que evoca en el sujeto. Andamiar la escritura implica recibir ese sentido vital y acompañar el pasaje consciente hacia el género escolar.',
        quote:
          'El pensamiento no se expresa simplemente en palabras, sino que llega a la existencia a través de ellas.',
        quoteAuthor: 'Lev S. Vigotski (Pensamiento y Lenguaje)'
      }
    }
  },
  {
    id: 'caso-3-posadas',
    number: 3,
    title: 'Argumentar sobre los arroyos urbanos con fuentes',
    shortTitle: 'Argumentación científica en secundaria',
    location: 'Posadas (barrio periférico), Misiones',
    contextLabel: 'Escuela secundaria orientada',
    difficulty: 'Intermedio',
    theoreticalAxis: 'Procesos psicológicos superiores avanzados · Colaboración entre pares',
    narrative: [
      { text: 'En 3.º año de secundaria en Posadas, los adolescentes debaten con lucidez sobre las ' },
      { text: 'inundaciones del arroyo cercano y el calor extremo', highlight: true },
      { text: ' en el barrio. Sin embargo, al redactar un ' },
      { text: 'texto argumentativo científico con fuentes', highlight: true },
      { text: ', solo enumeran opiniones sueltas sin articular evidencias ni contraargumentos.' }
    ],
    culturalNote:
      'La conciencia territorial y ambiental de los jóvenes expresa pensamiento situado crítico; el paso a los procesos psicológicos superiores avanzados requiere dominio voluntario de géneros argumentativos.',
    phase1: {
      instruction:
        'Atención: ahora hay 4 tarjetas. Ubicá las 3 que corresponden a ZDR, ZDP y Potencial, y enviá el distractor conceptual al área de descarte.',
      hasDistractor: true,
      cards: [
        {
          id: 'c3-zdr',
          label: 'Formular opiniones orales fundamentadas en su experiencia territorial sobre las crecidas del arroyo y el calor barrial.',
          targetZone: 'zdr',
          feedbackIfMisplaced: {
            zdp: 'Ese debate oral ya sucede con solvencia sin que armes un andamio previo. ¿Es un fruto consolidado o un capullo?',
            potencial: 'Ya lo hacen hoy en clase de forma espontánea. ¿En qué círculo corresponde ubicar los saberes disponibles?'
          }
        },
        {
          id: 'c3-zdp',
          label: 'Construir en pequeños grupos heterogéneos una matriz de "afirmación + dato de fuente + contraargumento" con guía de conectores.',
          targetZone: 'zdp',
          feedbackIfMisplaced: {
            zdr: 'Justamente integrar datos y contraargumentos les cuesta solos. Aquí actúan dos mediadores: la matriz de escritura y el par más capaz.',
            distractor: '¡Ojo! Esta propuesta no es un distractor: combina trabajo colaborativo entre pares e instrumento semiótico (matriz de conectores).'
          }
        },
        {
          id: 'c3-pot',
          label: 'Redactar individualmente ensayos argumentativos científicos integrando citas, datos empíricos y refutaciones.',
          targetZone: 'potencial',
          feedbackIfMisplaced: {
            zdp: 'Este enunciado describe el desempeño autónomo futuro sin la matriz ni el grupo guiado.',
            zdr: 'Hoy aún no logran articular evidencias y refutaciones por sí mismos en un ensayo escrito.'
          }
        },
        {
          id: 'c3-dist',
          label: 'Copiar veinte veces definiciones del manual sobre ecosistemas acuáticos para memorizar vocabulario técnico.',
          targetZone: 'distractor',
          feedbackIfMisplaced: {
            zdp: '¿La copia mecánica repetitiva genera comprensión relacional o es un ejercicio conductista desconectado de la ZDP?',
            zdr: 'Copiar mecánicamente no describe lo que los jóvenes ya dominan ni moviliza procesos psicológicos superiores avanzados.'
          }
        }
      ],
      hints: [
        'Hay una tarjeta que propone una práctica puramente mecánica y descontextualizada: esa no pertenece a ninguna zona de desarrollo genuino.',
        'Fijate dónde aparece la colaboración entre pares y un instrumento organizador (matriz/conectores): ahí late la ZDP.',
        'Recordá: el debate barrial oral ya está vivo (ZDR); el ensayo científico individual con refutaciones es la meta (Potencial).'
      ],
      guidedAnalysis: [
        '1. Distractor teórico: La copia repetitiva de definiciones no construye procesos psicológicos superiores avanzados ni negocia significados.',
        '2. ZDR: El debate oral lúcido sobre problemáticas ambientales locales.',
        '3. ZDP: La matriz grupal ("afirmación + fuente + contraargumento") mediada entre pares con distintos niveles de dominio.',
        '4. Potencial: La escritura individual autónoma de argumentación científica.'
      ]
    },
    phase2: {
      criticalIncident:
        'Un grupo entrega un párrafo que dice: "El arroyo se desborda porque la gente tira basura y nadie hace nada, eso está re mal". No incluyeron ninguno de los dos informes hídricos que tenían en la mesa.',
      options: [
        {
          id: 'c3-opt-a',
          label: 'Ponerles "Incompleto: falta citar fuentes" y devolverles la hoja sin orientación para que relean todo el informe.',
          isBest: false,
          theoreticalTag: 'Evaluación punitiva sin andamiaje',
          feedback:
            'Señalar la falta desde afuera ("falta citar") no muestra cómo conectar la percepción cotidiana del problema con la evidencia empírica.',
          followUpQuestion:
            '¿Qué diferencia hay entre calificar un déficit en el producto final y andamiar el proceso interpsicológico de escritura?'
        },
        {
          id: 'c3-opt-b',
          label: 'Revalorizar su hipótesis inicial sobre la obstrucción del cauce y pedirles que busquen en parejas qué dato del informe respalda o amplía esa idea usando una ficha de conectores.',
          isBest: true,
          theoreticalTag: 'Andamiaje con pares + mediación instrumental',
          feedback:
            'Tomaste su afirmación como hipótesis legítima (no como error vacío) y los invitaste a contrastarla con un artefacto cultural (el informe) apoyados en conectores argumentativos.',
          followUpQuestion:
            'Según Corral Ruso, ¿cómo actúan aquí el par, el docente y la ficha de conectores formando un sistema relacional emergente?'
        },
        {
          id: 'c3-opt-c',
          label: 'Reescribirles el párrafo completo en el margen con lenguaje académico para que vean cómo queda bien.',
          isBest: false,
          theoreticalTag: 'Apropiación docente del texto',
          feedback:
            'Si reescribís por ellos, los estudiantes ven un modelo terminado, pero no atraviesan la operación cognitiva de vincular evidencia y tesis.',
          followUpQuestion:
            '¿Qué pierde el estudiante en términos de autoría y conciencia metacognitiva cuando el docente corrige reescribiendo?'
        },
        {
          id: 'c3-opt-d',
          label: 'Cambiar la consigna escrita por una charla libre, porque en secundaria es mejor priorizar que opinen.',
          isBest: false,
          theoreticalTag: 'Subestimación de la ZDP',
          feedback:
            'Quedarse solo en la oralidad espontánea renuncia a desarrollar los procesos psicológicos superiores avanzados propios del nivel secundario.',
          followUpQuestion:
            '¿Por qué Vigotski afirma que la enseñanza buena es la que se adelanta al desarrollo y tracciona los procesos superiores avanzados?'
        }
      ],
      consignaPrompt:
        'Escribí la pregunta o consigna concreta que le dejarías a ese grupo para que vinculen su frase con los datos del informe hídrico:',
      consignaPlaceholder:
        'Ej: "Su idea sobre los residuos obstruidos es un buen punto de partida. ¿Qué cifra del informe..."',
      consignaFallback:
        'Una buena consigna argumentativa toma la voz del grupo como tesis preliminar y pide el dato o contraargumento específico que la ponga a prueba.'
    },
    phase3: {
      metacognitionPrompt:
        '¿Por qué la colaboración entre pares y las herramientas de escritura (matrices, fichas) transforman la ZDP en un sistema relacional y no en una capacidad individual aislada?',
      theoreticalSheet: {
        title: 'Procesos psicológicos superiores avanzados y colaboración',
        authors: 'L. Vigotski · R. Corral Ruso',
        summary:
          'Los procesos psicológicos superiores avanzados (como la escritura científica y la argumentación descontextualizada) requieren control voluntario y uso consciente de signos. Según Corral Ruso, la ZDP no reside dentro de la cabeza de un alumno, sino en el sistema relacional emergente entre sujetos, mediadores e instrumentos culturales.',
        quote:
          'La Zona de Desarrollo Próximo emerge como un sistema dinámico de relaciones compartidas y mediatizadas.',
        quoteAuthor: 'Roberto Corral Ruso'
      }
    }
  },
  {
    id: 'caso-4-tecnica',
    number: 4,
    title: 'Anticipar con la palabra antes del taller agropecuario',
    shortTitle: 'Lenguaje planificador en escuela técnica',
    location: 'Eldorado / San Vicente, Misiones',
    contextLabel: 'Escuela técnica agropecuaria',
    difficulty: 'Intermedio',
    theoreticalAxis: 'Desplazamiento del lenguaje: de acompañar la acción a precederla y planificarla',
    narrative: [
      { text: 'En 4.º año de una escuela agrotécnica, los estudiantes manipulan herramientas y calibran equipos de riego ' },
      { text: 'observando e imitando al jefe de taller', highlight: true },
      { text: '. Pero al ingresar al laboratorio de suelos para una práctica nueva con reactivos, actúan por ensayo y error sin poder ' },
      { text: 'anticipar verbalmente los pasos y riesgos', highlight: true },
      { text: ' antes de tocar los frascos.' }
    ],
    culturalNote:
      'El saber-hacer práctico y corporal aprendido en el taller es valioso; el salto formativo consiste en volverlo consciente y planificable mediante el lenguaje verbal previo.',
    phase1: {
      instruction:
        'Ubicá las 3 tarjetas (incluye 1 distractor) y redactá con tus palabras la intervención mediadora correspondiente en la ZDP abierta.',
      hasDistractor: true,
      cards: [
        {
          id: 'c4-zdr',
          label: 'Ejecutar rutinas técnicas conocidas manipulando herramientas tras observar demostraciones prácticas directas.',
          targetZone: 'zdr',
          feedbackIfMisplaced: {
            potencial: 'Eso ya lo hacen en el taller actual por imitación directa.',
            distractor: 'La habilidad motriz adquirida por imitación es real y valiosa como punto de partida; no es un distractor.'
          }
        },
        {
          id: 'c4-pot',
          label: 'Planificar verbalmente un protocolo experimental, anticipar variables de seguridad y justificar decisiones antes de manipular reactivos.',
          targetZone: 'potencial',
          feedbackIfMisplaced: {
            zdr: 'Justamente hoy actúan por ensayo y error sin anticipar verbalmente. Eso aún no es autónomo.',
            distractor: 'Este es el horizonte formativo del pensamiento técnico-científico en laboratorio.'
          }
        },
        {
          id: 'c4-dist',
          label: 'Exigirles que ejecuten el análisis químico completo a solas en silencio absoluto desde el primer día para evaluar si "sirven para la técnica".',
          targetZone: 'distractor',
          feedbackIfMisplaced: {
            zdr: '¿Aislamiento en silencio desde el primer día describe un saber previo del alumno?',
            potencial: 'El silencio punitivo sin mediación lingüística ni seguridad es una exigencia fuera de alcance y un sesgo expulsivo, no un horizonte pedagógico.'
          }
        }
      ],
      openZone: {
        zone: 'zdp',
        label: 'Zona de Desarrollo Próximo (Redacción abierta)',
        prompt:
          'Redactá con tus palabras qué actividad o mediación ubicarías en la ZDP para lograr que el lenguaje pase de acompañar la acción a precederla y planificarla:',
        placeholder:
          'Ej: Pedirles en parejas que expliquen en voz alta y ordenen en tarjetas los pasos antes de tocar los reactivos...',
        keyTerms: ['verbal', 'habl', 'anticip', 'paso', 'parej', 'equip', 'guía', 'voz', 'plan', 'diálog', 'pregunt'],
        modelFocus:
          'Debe incluir algún dispositivo donde el estudiante verbalice, dialogue o secuencie el procedimiento ANTES de ejecutar la manipulación.',
        fallbackFeedback:
          'Buen aporte. Revisá si tu propuesta coloca efectivamente a la palabra ANTES de la acción física: en la teoría vigotskiana, el lenguaje planificador se vuelve herramienta de control consciente cuando el estudiante anticipa en voz alta junto a un par o docente qué va a hacer y por qué.'
      },
      hints: [
        'Hay una tarjeta que propone evaluar en silencio absoluto desde el primer día: pensá si eso respeta o niega la ZDP.',
        'La ejecución imitativa en taller ya está consolidada (ZDR); la planificación verbal autónoma en laboratorio es la meta (Potencial).',
        'Para tu redacción en la ZDP: ¿cómo hacés para que el habla ocurra ANTES de tocar los frascos y no después?'
      ],
      guidedAnalysis: [
        '1. Distractor: Exigir ejecución solitaria en silencio desde el día 1 confunde evaluación expulsiva con enseñanza.',
        '2. ZDR: Destreza práctica por imitación demostrativa en el taller.',
        '3. ZDP (tu redacción): Instancias dialogadas o protocolos de verbalización previa ("decime paso a paso qué harías y qué podría pasar antes de abrir el frasco").',
        '4. Potencial: Autorregulación verbal anticipatoria y justificación técnica autónoma.'
      ]
    },
    phase2: {
      criticalIncident:
        'En la mesada del laboratorio, Franco toma directamente la pipeta con ácido sin haber leído el protocolo y dice: "Profe, yo mirando cómo lo hace usted ya me doy maña".',
      options: [
        {
          id: 'c4-opt-a',
          label: 'Frenarlo amablemente antes de operar y pedirle que reconstruya en voz alta con su compañero los tres primeros pasos y su porqué en la pizarra de mesada.',
          isBest: true,
          theoreticalTag: 'Desplazamiento del lenguaje planificador',
          feedback:
            'Desplazaste el lenguaje al momento previo a la acción: al verbalizar los pasos y riesgos con su compañero antes de manipular la pipeta, la palabra organiza y regula la práctica.',
          followUpQuestion:
            '¿Por qué hablar en voz alta con otro estudiante funciona aquí como puente hacia el futuro habla interna autorreguladora?'
        },
        {
          id: 'c4-opt-b',
          label: 'Hacer toda la demostración vos otra vez frente a la mesada mientras Franco observa en silencio.',
          isBest: false,
          theoreticalTag: 'Fijación en la imitación pasiva',
          feedback:
            'Repetir la demostración mantiene a Franco en la imitación visual (su ZDR) sin ayudarlo a dar el salto hacia la planificación verbal.',
          followUpQuestion:
            '¿Qué cambia en la actividad cognitiva de Franco si solo mira tu acción en lugar de tener que anticipar la suya con palabras?'
        },
        {
          id: 'c4-opt-c',
          label: 'Dejarlo probar igual con la pipeta para que aprenda del error práctico si algo sale mal.',
          isBest: false,
          theoreticalTag: 'Espontaneísmo riesgoso',
          feedback:
            'En un laboratorio con reactivos, el ensayo y error sin mediación simbólica previa no es pedagógico ni seguro.',
          followUpQuestion:
            '¿Cómo distinguirías la experimentación guiada de la ausencia de andamiaje?'
        },
        {
          id: 'c4-opt-d',
          label: 'Sancionarlo por impulsivo y mandarlo a leer diez páginas de normas de seguridad.',
          isBest: false,
          theoreticalTag: 'Disciplinamiento punitivo',
          feedback:
            'Interpretar su entusiasmo práctico como indisciplina desaprovecha su disposición activa y bloquea la negociación de sentido.',
          followUpQuestion:
            '¿Cómo canalizar esa iniciativa corporal de Franco hacia la anticipación reflexiva?'
        }
      ],
      consignaPrompt:
        'Escribí la consigna exacta que le dirías a Franco apenas toma la pipeta para invitarlo a anticipar con palabras:',
      consignaPlaceholder:
        'Ej: "Franco, buenísimo el empuje. Antes de cargar la pipeta, contame vos y tu compañero..."',
      consignaFallback:
        'Una intervención precisa frena la acción impulsiva sin desvalorizar la iniciativa práctica, pidiendo una secuencia verbal previa ("¿qué va primero y qué cuidamos?").'
    },
    phase3: {
      metacognitionPrompt:
        '¿Por qué en la enseñanza técnica el lenguaje no es un "adorno teórico" separado de la práctica, sino una herramienta concreta de planificación y seguridad?',
      theoreticalSheet: {
        title: 'El desplazamiento del lenguaje hacia la función planificadora',
        authors: 'L. Vigotski · J. Bruner',
        summary:
          'En el desarrollo infantil y en el aprendizaje de oficios complejos, el lenguaje primero acompaña o comenta la acción ya realizada; luego se desplaza al inicio y la precede, convirtiéndose en instrumento de planificación, previsión de riesgos y autorregulación consciente.',
        quote:
          'El lenguaje llega a preceder a la acción y a orientarla, funcionando como plano interno de la conducta voluntaria.',
        quoteAuthor: 'Lev S. Vigotski'
      }
    }
  },
  {
    id: 'caso-5-garupa',
    number: 5,
    title: 'Recuperar el asombro y la palabra en el apoyo comunitario',
    shortTitle: 'Cuerpo, afecto y diálogo en espacio socioeducativo',
    location: 'Garupá / Posadas, Misiones',
    contextLabel: 'Espacio socioeducativo comunitario',
    difficulty: 'Desafío',
    theoreticalAxis: 'Unidad cuerpo-emoción-cognición · Diálogo freireano · Asombro (Bruner) · Sistema relacional',
    narrative: [
      { text: 'En un espacio de apoyo escolar en Garupá, jóvenes de 14 a 16 años llegan después de múltiples repitencias: se sientan encorvados al fondo y dicen ' },
      { text: '"nosotros ya no servimos para la escuela"', highlight: true },
      { text: '. Sin embargo, en el patio organizan campeonatos de fútbol con reglamentos complejos y editan videos musicales con celular. El desafío es construir ' },
      { text: 'participación genuina sin infantilizar ni abandonar', highlight: true },
      { text: '.' }
    ],
    culturalNote:
      'La desmotivación corporal y afectiva no es apatía innata: es una huella histórica de exclusión escolar. Desde una mirada monista, afecto y cognición son inseparables.',
    phase1: {
      instruction:
        'Ubicá las tarjetas (hay 1 distractor) y formulá con tus palabras el Nivel de Desarrollo Potencial deseado para este grupo.',
      hasDistractor: true,
      cards: [
        {
          id: 'c5-zdr',
          label: 'Organizar torneos barriales, negociar reglas grupales y producir piezas audiovisuales en celular de manera autónoma.',
          targetZone: 'zdr',
          feedbackIfMisplaced: {
            zdp: 'Esas prácticas organizativas y expresivas ya las sostienen solos en el barrio; constituyen su ZDR potente aunque la escuela no las mire.',
            distractor: 'No subestimes estas prácticas culturales juveniles: allí hay planificación, simbolización y liderazgo reales.'
          }
        },
        {
          id: 'c5-zdp',
          label: 'Codiseñar junto al educador un proyecto de crónica barrial audiovisual que integre lectura crítica, cálculo de costos y voz propia.',
          targetZone: 'zdp',
          feedbackIfMisplaced: {
            zdr: 'Ese puente entre su cultura juvenil y los saberes escolares aún no existe sin la mediación relacional del educador.',
            distractor: 'Acá está justamente la negociación cultural bruneriana y el diálogo freireano dentro de la ZDP.'
          }
        },
        {
          id: 'c5-dist',
          label: 'Entregarles fotocopias con dibujitos para colorear y sumas simples "para que se entretengan sin estresarse".',
          targetZone: 'distractor',
          feedbackIfMisplaced: {
            zdp: 'Infantilizar a adolescentes de 15 años con tareas por debajo de su dignidad intelectual refuerza la estigmatización y vacía la ZDP.',
            potencial: 'Entretener infantilizando no es un horizonte de desarrollo ni respeta la identidad juvenil.'
          }
        }
      ],
      openZone: {
        zone: 'potencial',
        label: 'Nivel de Desarrollo Potencial (Redacción abierta)',
        prompt:
          'Redactá con tus palabras cuál sería el Nivel de Desarrollo Potencial que proyectás para estos jóvenes tras atravesar ese andamiaje dialógico:',
        placeholder:
          'Ej: Participar con confianza y autonomía en producciones letradas y ciudadanas, reconociéndose capaces de aprender...',
        keyTerms: ['autonom', 'crític', 'proyect', 'confianz', 'propia', 'escrit', 'lectur', 'particip', 'ciudadan', 'identid'],
        modelFocus:
          'Debe articular agencia cognitiva, emocional y expresiva: apropiación autónoma de prácticas letradas/críticas y reconstrucción de la confianza como sujetos de aprendizaje.',
        fallbackFeedback:
          'Tu proyección apunta a la unidad entre cognición y afecto: en la perspectiva monista vigotskiana y freireana, el horizonte potencial no es solo "aprobar contenidos", sino reconstruir la agencia intelectual y el vínculo placentero con el conocimiento.'
      },
      hints: [
        'Cuidado con el distractor: infantilizar a jóvenes de 15 años con tareas triviales suele disfrazarse de "cuidado", pero destruye el asombro.',
        'Mirá qué ya resuelven con solvencia en el patio y con sus celulares: esa es su ZDR oculta para la escuela tradicional.',
        'En tu redacción del Nivel Potencial, integrá tanto la autonomía cognitiva (leer, producir, argumentar) como la recomposición afectiva frente al saber.'
      ],
      guidedAnalysis: [
        '1. Distractor: Infantilizar con fotocopias triviales niega su edad, su historia y su potencia intelectual.',
        '2. ZDR: Capacidad organizativa, liderazgo grupal y producción audiovisual cotidiana.',
        '3. ZDP: Proyecto compartido de crónica o podcast/video barrial donde el educador negocia significados y sostiene el asombro.',
        '4. Potencial (tu redacción): Autonomía letrada y emocional para producir discursos propios y sostener trayectorias educativas sin estigma.'
      ]
    },
    phase2: {
      criticalIncident:
        'Mateo tira la lapicera sobre la mesa, cruza los brazos y dice: "Al pedo venimos si igual en la escuela nos bochan siempre; esto de leer textos largos es para otros".',
      options: [
        {
          id: 'c5-opt-a',
          label: 'Escuchar su bronca sin sermones, proponerle elegir un tema del barrio que le intrigue para investigar en formato audio-crónica y leer juntos el primer fragmento clave.',
          isBest: true,
          theoreticalTag: 'Diálogo freireano + unidad afecto-cognición',
          feedback:
            'Reconociste la dimensión corporal y afectiva del rechazo escolar sin patologizarlo, abriste un diálogo genuino (Freire) y convocaste el asombro (Bruner) mediante lectura compartida.',
          followUpQuestion:
            '¿Cómo evitarías que esta negociación de significados se quede solo en lo anecdótico y logre traccionar nuevos aprendizajes formales?'
        },
        {
          id: 'c5-opt-b',
          label: 'Darle una charla motivacional sobre que "si te esforzás todo se puede" y pedirle que lea el texto completo en silencio.',
          isBest: false,
          theoreticalTag: 'Meritocracia individualista',
          feedback:
            'Responsabilizar al esfuerzo individual desconoce que el aprendizaje y la desmotivación emergen en un sistema relacional situado.',
          followUpQuestion:
            '¿Qué dice Corral Ruso sobre reducir el desempeño de un estudiante a una supuesta falta de voluntad individual?'
        },
        {
          id: 'c5-opt-c',
          label: 'Dejar que mire videos en el celular todo el taller para que al menos siga asistiendo al espacio comunitario.',
          isBest: false,
          theoreticalTag: 'Asistencialismo sin propuesta',
          feedback:
            'Contener sin ofrecer desafíos en la ZDP es una forma sutil de abandono pedagógico que confirma su sospecha de "no servir".',
          followUpQuestion:
            '¿Por qué el cuidado genuino en educación implica sostener altas expectativas andamiadas?'
        },
        {
          id: 'c5-opt-d',
          label: 'Simplificar el texto a tres oraciones sueltas con letra grande para que no le cueste.',
          isBest: false,
          theoreticalTag: 'Infantilización empobrecedora',
          feedback:
            'Recortar la complejidad cultural priva a Mateo de la experiencia del asombro y subestima su capacidad crítica.',
          followUpQuestion:
            '¿Cuál es la diferencia entre andamiar un texto complejo y empobrecerlo?'
        }
      ],
      consignaPrompt:
        'Redactá qué le dirías cara a cara a Mateo para negociar sentido, validar su experiencia y abrir el asombro:',
      consignaPlaceholder:
        'Ej: "Te escucho, Mateo. Tiene sentido que dé bronca cuando nadie explica para qué sirve..."',
      consignaFallback:
        'Tu respuesta abre una relación dialógica que valida el sentir corporal-emocional sin renunciar a proponer un desafío cultural genuino.'
    },
    phase3: {
      metacognitionPrompt:
        '¿Qué aprendiste al recorrer estos 5 casos sobre la diferencia entre mirar al alumno desde "lo que le falta" versus mirar la ZDP como sistema relacional?',
      theoreticalSheet: {
        title: 'Unidad cuerpo-emoción-cognición, diálogo y asombro',
        authors: 'L. Vigotski · P. Freire · J. Bruner · R. Corral Ruso',
        summary:
          'Vigotski defendió una psicología monista donde pensamiento y afecto forman una unidad indisoluble ("vivencia" / perezhivanie). Freire aporta el diálogo horizontal que parte del universo vocabular del otro; Bruner recuerda que enseñar es compartir el asombro y negociar cultura; Corral Ruso muestra que la ZDP cambia cuando transformamos las relaciones del aula.',
        quote:
          'El pensamiento tiene su origen en la esfera de la motivación, la cual incluye nuestras inclinaciones, necesidades, intereses, impulsos, afectos y emociones.',
        quoteAuthor: 'Lev S. Vigotski'
      }
    }
  }
];
