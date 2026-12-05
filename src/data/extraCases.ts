import type { CaseScenario } from '../types';

/**
 * Curated regional expansion cases for Misiones and NEA (used as instant offline/fallback
 * expansions when adding new cases with similar themes).
 */
export const EXTRA_CASES_BY_THEME: Record<string, Omit<CaseScenario, 'number'>[]> = {
  'caso-1-san-pedro': [
    {
      id: 'extra-1-el-soberbio',
      title: 'Proporciones entre la feria franca y el cuaderno',
      shortTitle: 'Medidas de feria y proporcionalidad',
      location: 'El Soberbio, Misiones',
      contextLabel: 'Escuela primaria rural',
      difficulty: 'Inicial',
      theoreticalAxis: 'Conceptos cotidianos vs. científicos · Continuidad y ruptura (Vigotski)',
      sourceThemeTitle: 'Cálculo yerbatero y fracciones',
      isGenerated: true,
      narrative: [
        { text: 'En 6.º grado, varias niñas y niños ayudan los fines de semana en la ' },
        { text: 'feria franca armando paquetes de mandioca y queso criollo', highlight: true },
        { text: ', calculando al vuelo el precio de medio kilo o tres cuartos. Pero frente a tablas de ' },
        { text: 'proporcionalidad directa con fracciones', highlight: true },
        { text: ' en la carpeta, no logran completar los casilleros.' }
      ],
      culturalNote:
        'El cálculo comercial cotidiano en la feria franca implica relaciones proporcionales reales; la escuela puede volverlas conscientes y sistemáticas.',
      phase1: {
        instruction:
          'Ubicá cada tarjeta en el círculo correspondiente para mapear las zonas de este grupo.',
        hasDistractor: false,
        cards: [
          {
            id: 'ex1-zdr',
            label: 'Estimar y cobrar precios de medios y cuartos kilos de mandioca en el puesto de la feria.',
            targetZone: 'zdr',
            feedbackIfMisplaced: {
              zdp: 'Ese cálculo ya lo realizan de forma autónoma cada sábado en la feria.',
              potencial: 'Ya es un saber disponible sin mediación escolar.'
            }
          },
          {
            id: 'ex1-zdp',
            label: 'Registrar precios reales de la feria en una tabla guiada junto al docente para descubrir constantes de proporcionalidad.',
            targetZone: 'zdp',
            feedbackIfMisplaced: {
              zdr: 'Pasar de la estimación oral a una tabla sistemática requiere todavía mediación gráfica y docente.',
              potencial: 'Aquí aparece el andamio compartido ("tabla guiada junto al docente").'
            }
          },
          {
            id: 'ex1-pot',
            label: 'Resolver de modo autónomo problemas nuevos de proporcionalidad directa usando notación fraccionaria y decimal.',
            targetZone: 'potencial',
            feedbackIfMisplaced: {
              zdr: 'Hoy se traban al completar tablas formales por sí solos.',
              zdp: 'Describe la autonomía futura sin apoyo inmediato.'
            }
          }
        ],
        hints: [
          'Identificá qué operación ya resuelven con soltura fuera de la escuela.',
          'Buscá la tarjeta donde un registro tabular acompañado conecta la feria con el lenguaje matemático.',
          'El Nivel Potencial expresa el uso independiente de tablas y notación formal.'
        ],
        guidedAnalysis: [
          '1. ZDR: Cálculo mental de precios y pesos en la feria franca.',
          '2. ZDP: Tabla comparativa mediada por el docente para explicitar la relación proporcional.',
          '3. Potencial: Resolución autónoma de problemas formales de proporcionalidad.'
        ]
      },
      phase2: {
        criticalIncident:
          'Sofía mira la tabla vacía de "1/4 kg · 1/2 kg · 3/4 kg" y dice: "Profe, yo sé cobrar si me dan el billete en la feria, pero acá en el cuadro no sé qué multiplicar".',
        options: [
          {
            id: 'ex1-opt-a',
            label: 'Pedirle que anote primero cuánto sale 1 kg en su puesto y luego conversar en parejas cómo partir ese valor en mitades y cuartos en la tabla.',
            isBest: true,
            theoreticalTag: 'Puente cotidiano-científico + pares',
            feedback:
              'Partiste del referente real que Sofía domina (1 kg en la feria) y organizaste una mediación con pares sobre la tabla.',
            followUpQuestion:
              '¿Qué pregunta harías después para que note la regla general sin depender del ejemplo de la mandioca?'
          },
          {
            id: 'ex1-opt-b',
            label: 'Explicar en el pizarrón la regla de tres simple con letras (a/b = c/d) y pedir que copie.',
            isBest: false,
            theoreticalTag: 'Formalismo desconectado',
            feedback:
              'Introducir símbolos algebraicos sin puente con el sentido cotidiano profundiza la brecha entre feria y escuela.',
            followUpQuestion:
              '¿Cómo conectaría Vigotski la experiencia de Sofía con la sistematicidad del concepto científico?'
          },
          {
            id: 'ex1-opt-c',
            label: 'Decirle que vuelva a intentar sola en su banco porque en 6.º grado ya debería saber tablas.',
            isBest: false,
            theoreticalTag: 'Exigencia sin andamiaje',
            feedback:
              'Culpar la trayectoria previa cancela la posibilidad de intervenir en la ZDP.',
            followUpQuestion:
              '¿Qué pierde el docente si evalúa solo lo que falta en lugar de mirar los "capullos" en maduración?'
          },
          {
            id: 'ex1-opt-d',
            label: 'Completarle los dos primeros casilleros para que siga por imitación.',
            isBest: false,
            theoreticalTag: 'Copia sin comprensión',
            feedback:
              'Llenar la tabla por ella no explicita el criterio proporcional.',
            followUpQuestion:
              '¿Cómo lograr que Sofía verbalice la relación antes de escribir el número?'
          }
        ],
        consignaPrompt:
          'Escribí la breve pregunta que le harías a Sofía para unir lo que sabe cobrar en la feria con el primer casillero de la tabla:',
        consignaPlaceholder:
          'Ej: "Sofía, si el kilo de mandioca está a $800 en tu puesto, ¿cómo anotaríamos..."',
        consignaFallback:
          'Tu consigna toma el precio real de la feria como anclaje concreto. Preguntate si invita a Sofía a explicar cómo calcula la mitad antes de escribir la fracción.'
      },
      phase3: {
        metacognitionPrompt:
          '¿Cómo evitamos que la matemática escolar desautorice los cálculos rápidos que los chicos ya realizan en la economía familiar?',
        theoreticalSheet: {
          title: 'Ascenso y descenso entre conceptos cotidianos y científicos',
          authors: 'L. Vigotski',
          summary:
            'El concepto cotidiano le da cuerpo y sentido vital al concepto científico; el concepto científico le da conciencia reflexiva y generalización al cotidiano.',
          quote:
            'Los conceptos científicos descienden hacia lo concreto a través de los cotidianos, y los cotidianos ascienden hacia la conciencia.',
          quoteAuthor: 'Lev S. Vigotski'
        }
      }
    }
  ],
  'caso-2-frontera': [
    {
      id: 'extra-2-apostoles',
      title: 'Relatos en guaraní jopara y crónicas escolares',
      shortTitle: 'Oralidad bilingüe y crónica escrita',
      location: 'Apóstoles, Misiones',
      contextLabel: 'Escuela primaria periurbana',
      difficulty: 'Inicial',
      theoreticalAxis: 'Lenguaje como organizador del pensamiento · Sentido vs. significado',
      sourceThemeTitle: 'Bilingüismo y escritura narrativa',
      isGenerated: true,
      narrative: [
        { text: 'En 5.º grado, varios estudiantes escuchan historias familiares con expresiones en ' },
        { text: 'guaraní y español coloquial regional', highlight: true },
        { text: '. Al debatir en ronda captan matices finos del relato, pero al redactar una ' },
        { text: 'crónica breve sobre una fiesta popular local', highlight: true },
        { text: ', escriben apenas dos renglones rígidos por miedo a equivocarse.' }
      ],
      culturalNote:
        'Las marcas del guaraní y del habla regional portan memoria afectiva y sentido comunitario.',
      phase1: {
        instruction:
          'Ordená las tarjetas en el diagrama concéntrico para planificar tu intervención.',
        hasDistractor: false,
        cards: [
          {
            id: 'ex2-zdr',
            label: 'Comprender e intercambiar oralmente anécdotas comunitarias cargadas de matices en su habla cotidiana.',
            targetZone: 'zdr',
            feedbackIfMisplaced: {
              zdp: 'La comprensión e intercambio oral ya ocurren fluidamente en la ronda.',
              potencial: 'Ya es parte de su repertorio autónomo actual.'
            }
          },
          {
            id: 'ex2-zdp',
            label: 'Armar en parejas una línea temporal ilustrada y un banco de palabras locales con su equivalente en registro escrito escolar.',
            targetZone: 'zdp',
            feedbackIfMisplaced: {
              zdr: 'Todavía necesitan ese puente visual y léxico compartido antes de redactar solos.',
              potencial: 'Es un dispositivo de andamiaje compartido, no la meta final autónoma.'
            }
          },
          {
            id: 'ex2-pot',
            label: 'Escribir y editar de forma independiente crónicas escolares coherentes valorando las voces locales.',
            targetZone: 'potencial',
            feedbackIfMisplaced: {
              zdr: 'Hoy escriben dos renglones rígidos por inhibición.',
              zdp: 'Representa el desempeño autónomo luego del proceso de mediación.'
            }
          }
        ],
        hints: [
          'Observá qué logran sin ayuda en la ronda oral.',
          'Identificá qué herramienta intermedia (línea temporal + banco de palabras en parejas) organiza el paso al papel.',
          'El Potencial proyecta la escritura y edición autónoma de crónicas.'
        ],
        guidedAnalysis: [
          '1. ZDR: Fluidez oral e interpretación cultural en ronda.',
          '2. ZDP: Línea temporal y glosario puente construido en parejas.',
          '3. Potencial: Producción escrita autónoma de crónicas escolares.'
        ]
      },
      phase2: {
        criticalIncident:
          'Joaquín se queda mirando su hoja y te dice: "Seño, mi abuela cuenta re lindo lo de la yerra, pero si pongo palabras como las dice ella me van a tachar todo".',
        options: [
          {
            id: 'ex2-opt-a',
            label: 'Proponerle incluir las palabras de la abuela entre comillas con una breve aclaración para el lector, organizando primero tres escenas de la crónica.',
            isBest: true,
            theoreticalTag: 'Negociación cultural + sentido y significado',
            feedback:
              'Respetaste el sentido afectivo de la voz familiar mientras enseñaste una convención concreta del registro escrito (citas y planificación en tres escenas).',
            followUpQuestion:
              '¿Cómo aprovecharías la revisión entre pares para que Joaquín note qué necesita saber un lector de otra provincia?'
          },
          {
            id: 'ex2-opt-b',
            label: 'Pedirle que cambie todas las palabras regionales por sinónimos del diccionario antes de empezar a escribir.',
            isBest: false,
            theoreticalTag: 'Barrera previa paralizante',
            feedback:
              'Exigir corrección léxica antes de generar ideas bloquea la función planificadora del lenguaje.',
            followUpQuestion:
              '¿Qué pasa con el flujo del pensamiento cuando priorizamos la forma por sobre el sentido en el primer borrador?'
          },
          {
            id: 'ex2-opt-c',
            label: 'Escribir vos el primer párrafo en su hoja para darle impulso.',
            isBest: false,
            theoreticalTag: 'Sustitución autoral',
            feedback:
              'Iniciar el texto por él le quita la experiencia de organizar su propia voz.',
            followUpQuestion:
              '¿Qué pregunta disparadora podría reemplazar el hecho de escribirle el comienzo?'
          },
          {
            id: 'ex2-opt-d',
            label: 'Decirle que si le cuesta escribir, haga solo un dibujo de la historia.',
            isBest: false,
            theoreticalTag: 'Renuncia al derecho a la escritura',
            feedback:
              'Reemplazar la escritura por dibujo evita el desafío de apropiarse de la palabra escrita.',
            followUpQuestion:
              '¿Cómo usar el dibujo como andamio previo a la escritura y no como reemplazo?'
          }
        ],
        consignaPrompt:
          'Escribí qué le responderías a Joaquín para que integre la voz de su abuela y se anime a planificar el borrador:',
        consignaPlaceholder:
          'Ej: "Joaquín, la voz de tu abuela le da vida a la crónica. ¿Qué tres momentos..."',
        consignaFallback:
          'Tu respuesta valida el repertorio cultural del hogar y propone un esquema simple de planificación antes de revisar la norma.'
      },
      phase3: {
        metacognitionPrompt:
          '¿Cómo cambia la enseñanza de la lengua cuando distinguimos "error gramatical" de "diferencia cultural o dialectal"?',
        theoreticalSheet: {
          title: 'Sentido subjetivo y significado social en la escritura',
          authors: 'L. Vigotski · J. Bruner',
          summary:
            'La escritura exige descontextualizar el enunciado para un lector ausente. Ese pasaje se aprende negociando significados sin borrar el sentido personal del hablante.',
          quote:
            'La cultura provee los instrumentos simbólicos con los que damos forma pública a nuestra experiencia.',
          quoteAuthor: 'Jerome Bruner'
        }
      }
    }
  ],
  'caso-3-posadas': [
    {
      id: 'extra-3-montecarlo',
      title: 'Debate forestal y datos científicos en secundaria',
      shortTitle: 'Argumentación ambiental con evidencias',
      location: 'Montecarlo, Misiones',
      contextLabel: 'Escuela secundaria orientada',
      difficulty: 'Intermedio',
      theoreticalAxis: 'Procesos psicológicos superiores avanzados · Colaboración entre pares',
      sourceThemeTitle: 'Argumentación científica en secundaria',
      isGenerated: true,
      narrative: [
        { text: 'En 4.º año de Montecarlo, los estudiantes discuten apasionadamente sobre el impacto de las ' },
        { text: 'plantaciones de pinos y la conservación del monte nativo', highlight: true },
        { text: ' en las nacientes de agua. Pero al elaborar un ' },
        { text: 'informe argumentativo con datos estadísticos', highlight: true },
        { text: ', solo repiten consignas generales sin contrastar posturas ni citar mediciones.' }
      ],
      culturalNote:
        'El compromiso ambiental territorial es un motor epistémico valioso que pide herramientas de argumentación científica.',
      phase1: {
        instruction:
          'Ubicá las 3 tarjetas de desarrollo en su zona y enviá el distractor al banco de descarte.',
        hasDistractor: true,
        cards: [
          {
            id: 'ex3-zdr',
            label: 'Expresar posturas orales claras basadas en vivencias familiares sobre sequías y monte nativo.',
            targetZone: 'zdr',
            feedbackIfMisplaced: {
              zdp: 'Esa expresión oral ya ocurre con soltura sin andamiaje.',
              distractor: 'Es un saber territorial legítimo, no un distractor.'
            }
          },
          {
            id: 'ex3-zdp',
            label: 'Contrastar en duplas dos gráficos hídricos mediante una guía de preguntas que exige citar un dato por argumento.',
            targetZone: 'zdp',
            feedbackIfMisplaced: {
              zdr: 'Justamente leer gráficos y vincular datos con argumentos es lo que todavía requiere guía y trabajo entre pares.',
              distractor: 'Esta guía en duplas es un andamio instrumental y relacional genuino.'
            }
          },
          {
            id: 'ex3-pot',
            label: 'Producir individualmente informes argumentativos integrando datos cuantitativos y contraargumentos.',
            targetZone: 'potencial',
            feedbackIfMisplaced: {
              zdr: 'Aún no logran integrar mediciones en informes escritos autónomos.',
              zdp: 'Describe el horizonte autónomo posterior a la internalización.'
            }
          },
          {
            id: 'ex3-dist',
            label: 'Memorizar de memoria treinta especies arbóreas en latín antes de poder opinar en clase.',
            targetZone: 'distractor',
            feedbackIfMisplaced: {
              zdp: 'Memorizar listados descontextualizados bloquea la participación y no construye argumentación científica.',
              potencial: 'La memorización mecánica aislada no constituye un proceso psicológico superior avanzado significativo.'
            }
          }
        ],
        hints: [
          'Detectá qué tarjeta impone un requisito memorístico desvinculado de la comprensión.',
          'Buscá dónde trabajan en duplas con gráficos y una guía de preguntas.',
          'El debate oral situado es la ZDR; el informe escrito individual es el Potencial.'
        ],
        guidedAnalysis: [
          '1. Distractor: Memorizar nombres en latín como barrera previa.',
          '2. ZDR: Debate oral con conciencia ambiental local.',
          '3. ZDP: Lectura guiada de gráficos en duplas para unir afirmación y dato.',
          '4. Potencial: Redacción autónoma de informes argumentativos con evidencias.'
        ]
      },
      phase2: {
        criticalIncident:
          'Una dupla escribe: "El monte nativo siempre es mejor porque sí y los datos no hacen falta cuando todos sabemos lo que pasa".',
        options: [
          {
            id: 'ex3-opt-a',
            label: 'Valorar su defensa del monte y desafiarlos a elegir un dato del gráfico de infiltración de agua que convenza incluso a alguien que piensa distinto.',
            isBest: true,
            theoreticalTag: 'Contraargumentación + sistema relacional',
            feedback:
              'Introducís la perspectiva del destinatario escéptico como motor para usar evidencia científica sin descalificar su compromiso ambiental.',
            followUpQuestion:
              '¿Cómo cambia la función del dato estadístico cuando el estudiante lo necesita para dialogar con otra postura?'
          },
          {
            id: 'ex3-opt-b',
            label: 'Bajarles la nota por falta de rigor científico.',
            isBest: false,
            theoreticalTag: 'Sanción sin mediación',
            feedback:
              'Calificar negativamente sin mostrar el sentido comunicativo de la evidencia refuerza el rechazo al dato.',
            followUpQuestion:
              '¿Para qué sirve señalar un déficit si no se ofrece un instrumento para superarlo?'
          },
          {
            id: 'ex3-opt-c',
            label: 'Darles la razón y aceptar la entrega sin datos.',
            isBest: false,
            theoreticalTag: 'Renuncia al género científico',
            feedback:
              'Evitar el trabajo con fuentes impide apropiarse de procesos superiores avanzados.',
            followUpQuestion:
              '¿Cómo sostener la exigencia intelectual sin perder la cercanía dialógica?'
          },
          {
            id: 'ex3-opt-d',
            label: 'Copiarles en el pizarrón el párrafo exacto de conclusión para que lo agreguen.',
            isBest: false,
            theoreticalTag: 'Sustitución del pensamiento',
            feedback:
              'Dictar la conclusión anula el razonamiento inferencial sobre el gráfico.',
            followUpQuestion:
              '¿Qué operación intelectual queda en manos del docente si resuelve la síntesis?'
          }
        ],
        consignaPrompt:
          'Escribí qué pregunta le harías a esa dupla para que descubran por qué necesitan un dato del gráfico frente a otro interlocutor:',
        consignaPlaceholder:
          'Ej: "Si tuvieran que presentar esto en el concejo deliberante frente a alguien que duda..."',
        consignaFallback:
          'Posicionar al grupo frente a una audiencia real transforma el dato en una herramienta de diálogo y no en un requisito burocrático.'
      },
      phase3: {
        metacognitionPrompt:
          '¿Qué papel cumple el conflicto de perspectivas (pensar en un interlocutor que opina distinto) para activar los procesos psicológicos superiores avanzados?',
        theoreticalSheet: {
          title: 'Argumentación científica e intersubjetividad',
          authors: 'R. Corral Ruso · L. Vigotski',
          summary:
            'El pensamiento argumentativo nace en la discusión social interpsicológica antes de volverse diálogo interno autónomo.',
          quote:
            'Toda función en el desarrollo cultural aparece primero entre las personas y luego en el interior del propio sujeto.',
          quoteAuthor: 'Lev S. Vigotski'
        }
      }
    }
  ],
  'caso-4-tecnica': [
    {
      id: 'extra-4-puerto-rico',
      title: 'Planificar con la palabra en carpintería escolar',
      shortTitle: 'Lenguaje previo en taller de madera',
      location: 'Puerto Rico, Misiones',
      contextLabel: 'Escuela técnica industrial / agroforestal',
      difficulty: 'Intermedio',
      theoreticalAxis: 'Desplazamiento del lenguaje: de acompañar la acción a precederla y planificarla',
      sourceThemeTitle: 'Lenguaje planificador en escuela técnica',
      isGenerated: true,
      narrative: [
        { text: 'En el taller de carpintería, los estudiantes manejan lijadoras y ensambles simples ' },
        { text: 'repitiendo gestos observados en el instructor', highlight: true },
        { text: '. Sin embargo, al diseñar un mueble nuevo con la sierra sin fin, cortan piezas a destiempo sin ' },
        { text: 'anticipar verbalmente el orden de cortes y las medidas de seguridad', highlight: true },
        { text: '.' }
      ],
      culturalNote:
        'La destreza manual adquirida en el hacer cotidiano se potencia cuando se vuelve planificable mediante la palabra.',
      phase1: {
        instruction:
          'Ubicá las tarjetas (incluye 1 distractor) y redactá la mediación en la ZDP.',
        hasDistractor: true,
        cards: [
          {
            id: 'ex4-zdr',
            label: 'Realizar ensambles básicos y lijado siguiendo demostraciones visuales previas.',
            targetZone: 'zdr',
            feedbackIfMisplaced: {
              potencial: 'Eso ya lo ejecutan hoy por imitación.',
              distractor: 'Es su punto de partida práctico real.'
            }
          },
          {
            id: 'ex4-pot',
            label: 'Secuenciar autónomamente un plan de corte, prever desperdicios y verbalizar protocolos de seguridad antes de encender la máquina.',
            targetZone: 'potencial',
            feedbackIfMisplaced: {
              zdr: 'Hoy cortan por ensayo y error sin plan previo.',
              distractor: 'Representa la autorregulación técnica esperada.'
            }
          },
          {
            id: 'ex4-dist',
            label: 'Prohibirles hablar entre compañeros durante todo el taller y evaluar solo la pieza final rota o sana.',
            targetZone: 'distractor',
            feedbackIfMisplaced: {
              zdr: 'El silencio punitivo no describe un saber del alumno.',
              potencial: 'Impedir el habla en taller bloquea justamente el desplazamiento del lenguaje planificador.'
            }
          }
        ],
        openZone: {
          zone: 'zdp',
          label: 'Zona de Desarrollo Próximo (Redacción abierta)',
          prompt:
            'Describí qué mediación pondrías en la ZDP para que el lenguaje preceda al encendido de la sierra:',
          placeholder:
            'Ej: Que cada pareja explique en voz alta sobre el croquis el orden de cortes antes de acercarse a la máquina...',
          keyTerms: ['habl', 'voz', 'antes', 'paso', 'croquis', 'parej', 'anticip', 'orden'],
          modelFocus:
            'Incluir verbalización compartida y secuenciación previa antes de operar la herramienta.',
          fallbackFeedback:
            'Bien orientado: al pedir que narren el orden de cortes sobre el croquis antes de encender la máquina, desplazás el lenguaje hacia la función planificadora.'
        },
        hints: [
          'El silencio obligatorio en taller va en contra de la función reguladora del lenguaje.',
          'La imitación manual es la ZDR; la planificación verbal autónoma es el Potencial.',
          'En tu redacción en la ZDP, ubicá la palabra hablada ANTES del corte físico.'
        ],
        guidedAnalysis: [
          '1. Distractor: Prohibir el diálogo entre pares y evaluar solo el producto final.',
          '2. ZDR: Habilidad manual por imitación.',
          '3. ZDP (tu redacción): Verbalización guiada de secuencia y riesgos sobre el plano antes de cortar.',
          '4. Potencial: Planificación verbal autónoma y autorregulación.'
        ]
      },
      phase2: {
        criticalIncident:
          'Lucas enchufa la caladora sin haber revisado el orden de los cortes y dice: "Profe, yo cortando sobre la marcha me acomodo".',
        options: [
          {
            id: 'ex4-opt-a',
            label: 'Pedirle que desenchufe un minuto y te cuente paso a paso junto a su dupla qué corte va primero y dónde apoyará las prensas.',
            isBest: true,
            theoreticalTag: 'Lenguaje previo regulador',
            feedback:
              'Convertiste el habla compartida en plano previo de orientación y cuidado físico antes de accionar la herramienta.',
            followUpQuestion:
              '¿Cómo irías cediendo esa pregunta de chequeo para que en futuros proyectos se la hagan entre pares sin vos?'
          },
          {
            id: 'ex4-opt-b',
            label: 'Tomar la caladora y hacer vos el primer corte de muestra.',
            isBest: false,
            theoreticalTag: 'Retorno a la imitación',
            feedback:
              'Si cortás vos, Lucas sigue observando sin verbalizar su plan.',
            followUpQuestion:
              '¿Qué diferencia hay entre mirar cómo corta otro y anticipar con palabras el propio corte?'
          },
          {
            id: 'ex4-opt-c',
            label: 'Dejarlo cortar igual para que aprenda si arruina la madera.',
            isBest: false,
            theoreticalTag: 'Riesgo sin andamio',
            feedback:
              'En máquinas de corte, el ensayo sin planificación previa pone en riesgo la seguridad.',
            followUpQuestion:
              '¿Cómo equilibrar autonomía con resguardo físico en la ZDP?'
          },
          {
            id: 'ex4-opt-d',
            label: 'Mandarlo a copiar el manual de la máquina durante toda la hora.',
            isBest: false,
            theoreticalTag: 'Castigo disociado',
            feedback:
              'Castigar el impulso de hacer desvincula la teoría de la práctica.',
            followUpQuestion:
              '¿Cómo aprovechar esa energía práctica invitando a pensar antes de cortar?'
          }
        ],
        consignaPrompt:
          'Escribí qué le dirías a Lucas para invitarlo a narrar sus pasos antes de encender la caladora:',
        consignaPlaceholder:
          'Ej: "Lucas, frenemos treinta segundos antes de prenderla. Contame sobre la madera..."',
        consignaFallback:
          'Tu intervención invita a transformar el impulso motor en planificación hablada sin desautorizar su entusiasmo.'
      },
      phase3: {
        metacognitionPrompt:
          '¿Por qué hablar en voz alta con un compañero antes de operar una herramienta ayuda luego al control interno individual?',
        theoreticalSheet: {
          title: 'Del habla social externa al habla interna planificadora',
          authors: 'L. Vigotski',
          summary:
            'El habla egocéntrica y dialógica no es un acompañamiento pasivo: se convierte en el instrumento con el cual el sujeto organiza su propia conducta futura.',
          quote:
            'El lenguaje primero sigue a la acción, luego la acompaña y finalmente la precede.',
          quoteAuthor: 'Lev S. Vigotski'
        }
      }
    }
  ],
  'caso-5-garupa': [
    {
      id: 'extra-5-aristobulo',
      title: 'Radio comunitaria y reencuentro escolar juvenil',
      shortTitle: 'Participación genuina y asombro en taller',
      location: 'Aristóbulo del Valle, Misiones',
      contextLabel: 'Centro socioeducativo juvenil',
      difficulty: 'Desafío',
      theoreticalAxis: 'Unidad cuerpo-emoción-cognición · Diálogo freireano · Asombro (Bruner)',
      sourceThemeTitle: 'Cuerpo, afecto y diálogo en espacio socioeducativo',
      isGenerated: true,
      narrative: [
        { text: 'En un centro comunitario, adolescentes que abandonaron la escuela llegan agotados tras changas y dicen ' },
        { text: '"a nosotros no nos da la cabeza para estudiar"', highlight: true },
        { text: '. Sin embargo, improvisan letras de rap y sostienen debates intensos sobre música y trabajo. El reto es tejer ' },
        { text: 'vínculos de asombro y participación genuina', highlight: true },
        { text: ' sin infantilizar ni bajar la vara.' }
      ],
      culturalNote:
        'La frase "no nos da la cabeza" es una marca social de expulsión, nunca un límite biológico ni cognitivo.',
      phase1: {
        instruction:
          'Ubicá las tarjetas (hay 1 distractor) y formulá el Nivel de Desarrollo Potencial.',
        hasDistractor: true,
        cards: [
          {
            id: 'ex5-zdr',
            label: 'Componer rimas orales, sostener ritmo grupal y debatir con lucidez problemáticas laborales del barrio.',
            targetZone: 'zdr',
            feedbackIfMisplaced: {
              zdp: 'Ya despliegan esa creatividad rítmica y verbal de forma autónoma.',
              distractor: 'Es un saber cultural poderoso de partida.'
            }
          },
          {
            id: 'ex5-zdp',
            label: 'Producir junto al educador un microprograma de radio escolar entrevistando trabajadores locales y redactando guiones compartidos.',
            targetZone: 'zdp',
            feedbackIfMisplaced: {
              zdr: 'La producción de guiones radiofónicos y entrevistas requiere todavía mediación compartida.',
              distractor: 'Este dispositivo articula diálogo freireano, asombro y andamiaje real.'
            }
          },
          {
            id: 'ex5-dist',
            label: 'Darles sopas de letras infantiles para "entretenerlos" porque vienen cansados de trabajar.',
            targetZone: 'distractor',
            feedbackIfMisplaced: {
              zdp: 'Infantilizar a jóvenes trabajadores confirma el estigma y vacía el sentido formativo.',
              potencial: 'No representa ningún desarrollo digno.'
            }
          }
        ],
        openZone: {
          zone: 'potencial',
          label: 'Nivel de Desarrollo Potencial (Redacción abierta)',
          prompt:
            'Escribí qué Nivel de Desarrollo Potencial imaginás que pueden alcanzar estos jóvenes tras el proyecto de radio:',
          placeholder:
            'Ej: Producir y leer textos críticos propios con autonomía, recuperando la confianza en su palabra pública...',
          keyTerms: ['autonom', 'palabr', 'confianz', 'crític', 'guion', 'lect', 'voz', 'derecho'],
          modelFocus:
            'Integrar apropiación letrada autónoma con reconstrucción de la confianza y agencia subjetiva.',
          fallbackFeedback:
            'Excelente horizonte: unir la apropiación de la lectura y escritura crítica con la recomposición afectiva frente al propio saber.'
        },
        hints: [
          'Las sopas de letras infantiles subestiman la trayectoria vital de estos jóvenes.',
          'Su capacidad oral y poética en el rap ya forma parte de su ZDR.',
          'En el Nivel Potencial, articulá autonomía intelectual con dignidad emocional.'
        ],
        guidedAnalysis: [
          '1. Distractor: Infantilizar con pasatiempos triviales.',
          '2. ZDR: Creación oral, ritmo y lectura crítica de su realidad laboral.',
          '3. ZDP: Guiones de radio comunitaria mediados en diálogo horizontal.',
          '4. Potencial (tu redacción): Autoría discursiva autónoma y reencuentro con el deseo de aprender.'
        ]
      },
      phase2: {
        criticalIncident:
          'Brisa empuja la carpeta de texto y dice: "Profe, yo trabajé toda la mañana en la chacra; leer textos aburridos no me cambia nada".',
        options: [
          {
            id: 'ex5-opt-a',
            label: 'Reconocer su cansancio físico, proponerle elegir juntas un testimonio breve sobre derechos juveniles en el agro y preparar preguntas de radio.',
            isBest: true,
            theoreticalTag: 'Monismo afecto-cognición + diálogo freireano',
            feedback:
              'Atendiste la corporalidad fatigada sin renunciar al desafío cultural, conectando la lectura con un problema vivo y un propósito real.',
            followUpQuestion:
              '¿Qué elemento de asombro o novedad sumarías en la próxima sesión para sostener el interés?'
          },
          {
            id: 'ex5-opt-b',
            label: 'Explicarle que sin terminar la lectura obligatoria no podrá aprobar nunca.',
            isBest: false,
            theoreticalTag: 'Amenaza acreditativa',
            feedback:
              'Apelar al miedo a desaprobar refuerza el rechazo corporal y emocional al espacio educativo.',
            followUpQuestion:
              '¿Qué sucede con la ZDP cuando el vínculo pedagógico se basa en la amenaza?'
          },
          {
            id: 'ex5-opt-c',
            label: 'Decirle que se quede descansando sin participar de ninguna actividad.',
            isBest: false,
            theoreticalTag: 'Abandono compasivo',
            feedback:
              'Cuidar no es excluir de la propuesta cultural, sino adaptar las formas de participación genuina.',
            followUpQuestion:
              '¿Cómo diseñar un formato de lectura compartida que respete el cansancio sin dejarla afuera?'
          },
          {
            id: 'ex5-opt-d',
            label: 'Darle un texto de segundo grado para que le resulte facilísimo.',
            isBest: false,
            theoreticalTag: 'Infantilización',
            feedback:
              'Subestimar la complejidad intelectual hiere la dignidad juvenil.',
            followUpQuestion:
              '¿Cómo mantener la complejidad del tema ofreciendo andamios de lectura compartida?'
          }
        ],
        consignaPrompt:
          'Escribí lo que le dirías a Brisa para validar su jornada y proponerle una lectura con sentido:',
        consignaPlaceholder:
          'Ej: "Brisa, sé lo pesado que es volver de la chacra. ¿Y si leemos juntas este recorte para armar..."',
        consignaFallback:
          'Tu respuesta acoge el cuerpo cansado y ofrece una tarea con interlocución real que devuelve el valor a la palabra.'
      },
      phase3: {
        metacognitionPrompt:
          '¿Por qué la pedagogía dialógica de Freire y la unidad emoción-cognición de Vigotski son inseparables al trabajar con trayectorias interrumpidas?',
        theoreticalSheet: {
          title: 'Diálogo, perezhivanie y asombro compartido',
          authors: 'P. Freire · L. Vigotski · J. Bruner',
          summary:
            'No hay cognición sin vivencia emocional ni diálogo sin respeto por el mundo vivido. El andamio efectivo despierta asombro en lugar de obediencia.',
          quote:
            'Enseñar no es transferir conocimiento, sino crear las posibilidades para su producción o construcción.',
          quoteAuthor: 'Paulo Freire'
        }
      }
    }
  ]
};
