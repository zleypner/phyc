import type { Metadata } from 'next';
import LesionesCondicionesPage from '@/components/pages/LesionesCondicionesPage';
import { BreadcrumbSchema, FAQSchema } from '@/components/seo';
import MedicalConditionSchema from '@/components/seo/MedicalConditionSchema';

const breadcrumbItems = [
  { name: 'Inicio', url: 'https://physicalcarefisioterapia.com' },
  { name: 'Lesiones y Condiciones', url: 'https://physicalcarefisioterapia.com/lesiones-y-condiciones' },
];

// Comprehensive list of medical conditions treated
const condicionesTratadas = [
  {
    id: 'fascitis-plantar',
    name: 'Fascitis Plantar',
    alternateName: ['Plantar Fasciitis', 'Dolor de Talón', 'Espolón Calcáneo'],
    description: 'La fascitis plantar es una inflamación de la fascia plantar, el tejido grueso que conecta el talón con los dedos del pie. Causa dolor intenso en el talón, especialmente al dar los primeros pasos por la mañana.',
    symptoms: ['Dolor punzante en el talón al despertar', 'Dolor que empeora después de estar de pie mucho tiempo', 'Rigidez en la planta del pie', 'Sensibilidad al presionar el talón'],
    causes: ['Sobrecarga por actividad física intensa', 'Uso de calzado inadecuado', 'Sobrepeso', 'Pie plano o arco muy alto', 'Permanecer de pie por períodos prolongados'],
    treatments: ['Ondas de choque extracorpóreas (ESWT)', 'Terapia manual', 'Ejercicios de estiramiento específicos', 'Plantillas ortopédicas personalizadas', 'Tecarterapia'],
    preventionTips: ['Usar calzado con buen soporte', 'Mantener un peso saludable', 'Estirar antes de hacer ejercicio', 'Evitar superficies duras'],
  },
  {
    id: 'tendinitis-aquiles',
    name: 'Tendinitis de Aquiles',
    alternateName: ['Achilles Tendinitis', 'Tendinopatía del Tendón de Aquiles'],
    description: 'La tendinitis de Aquiles es una lesión por sobreuso del tendón de Aquiles, que conecta los músculos de la pantorrilla con el hueso del talón. Es común en corredores y personas activas.',
    symptoms: ['Dolor en la parte posterior del tobillo', 'Rigidez matutina en el tendón', 'Engrosamiento del tendón', 'Dolor que aumenta con la actividad física'],
    causes: ['Aumento repentino de intensidad en entrenamiento', 'Calzado deportivo inadecuado', 'Músculos de la pantorrilla tensos', 'Edad avanzada', 'Pies planos'],
    treatments: ['Ondas de choque focales y radiales', 'EMTT (Magnetotransducción)', 'Ejercicios excéntricos', 'Terapia manual', 'Tecarterapia'],
    preventionTips: ['Aumentar gradualmente la intensidad del ejercicio', 'Fortalecer los músculos de la pantorrilla', 'Usar calzado adecuado', 'Calentar antes de ejercitarse'],
  },
  {
    id: 'epicondilitis',
    name: 'Epicondilitis (Codo de Tenista)',
    alternateName: ['Tennis Elbow', 'Epicondilitis Lateral', 'Codo de Golfista'],
    description: 'La epicondilitis es una inflamación de los tendones que se insertan en el epicóndilo del codo. Se produce por movimientos repetitivos del antebrazo y muñeca, común en deportistas y trabajadores manuales.',
    symptoms: ['Dolor en la parte externa del codo', 'Debilidad para agarrar objetos', 'Dolor al girar el antebrazo', 'Sensibilidad al tocar el codo'],
    causes: ['Movimientos repetitivos de muñeca y antebrazo', 'Técnica deportiva incorrecta', 'Uso excesivo del ratón y teclado', 'Trabajos manuales intensos'],
    treatments: ['Ondas de choque extracorpóreas', 'Terapia manual ortopédica', 'Ejercicios de fortalecimiento progresivo', 'Tecarterapia', 'Corrección de técnica deportiva'],
    preventionTips: ['Usar técnica correcta en deportes de raqueta', 'Tomar descansos frecuentes', 'Fortalecer músculos del antebrazo', 'Usar equipo ergonómico'],
  },
  {
    id: 'dolor-lumbar',
    name: 'Dolor Lumbar (Lumbalgia)',
    alternateName: ['Low Back Pain', 'Lumbago', 'Dolor de Espalda Baja'],
    description: 'El dolor lumbar o lumbalgia es una de las condiciones más comunes que afecta la parte baja de la espalda. Puede ser agudo (menos de 6 semanas) o crónico (más de 12 semanas) y limita significativamente la calidad de vida.',
    symptoms: ['Dolor en la parte baja de la espalda', 'Rigidez al moverse', 'Dificultad para estar de pie o sentado', 'Dolor que irradia hacia las piernas', 'Espasmos musculares'],
    causes: ['Mala postura', 'Levantar peso incorrectamente', 'Sedentarismo', 'Hernias discales', 'Degeneración de discos', 'Estrés'],
    treatments: ['Terapia manual ortopédica', 'Ejercicios de estabilización lumbar', 'Tecarterapia', 'Ondas de choque para puntos gatillo', 'Educación postural'],
    preventionTips: ['Mantener buena postura', 'Fortalecer el core', 'Evitar estar sentado por períodos prolongados', 'Levantar peso con las piernas'],
  },
  {
    id: 'dolor-cervical',
    name: 'Dolor Cervical (Cervicalgia)',
    alternateName: ['Neck Pain', 'Dolor de Cuello', 'Tensión Cervical'],
    description: 'El dolor cervical afecta el cuello y puede irradiarse hacia los hombros, brazos y cabeza. Es muy común en personas que trabajan frente a computadoras o tienen mala postura.',
    symptoms: ['Dolor y rigidez en el cuello', 'Dolores de cabeza tensionales', 'Dolor que irradia al hombro o brazo', 'Dificultad para girar la cabeza', 'Mareos ocasionales'],
    causes: ['Mala postura frente a pantallas', 'Dormir en posición inadecuada', 'Estrés y tensión muscular', 'Lesiones por latigazo cervical', 'Degeneración de discos cervicales'],
    treatments: ['Terapia manual cervical', 'Ejercicios de movilidad y fortalecimiento', 'Tecarterapia', 'Corrección postural', 'Ergonomía del puesto de trabajo'],
    preventionTips: ['Configurar correctamente el puesto de trabajo', 'Tomar pausas activas', 'Usar almohada adecuada', 'Realizar ejercicios de estiramiento'],
  },
  {
    id: 'lesion-manguito-rotador',
    name: 'Lesión del Manguito Rotador',
    alternateName: ['Rotator Cuff Injury', 'Tendinitis del Hombro', 'Desgarro del Manguito'],
    description: 'El manguito rotador es un grupo de cuatro músculos y tendones que estabilizan el hombro. Las lesiones pueden ir desde inflamación hasta desgarros parciales o completos, causando dolor significativo.',
    symptoms: ['Dolor al levantar el brazo', 'Debilidad en el hombro', 'Dolor nocturno al dormir sobre el hombro', 'Dificultad para actividades sobre la cabeza', 'Crepitación al mover el hombro'],
    causes: ['Movimientos repetitivos sobre la cabeza', 'Deportes de lanzamiento', 'Envejecimiento y desgaste', 'Trauma directo', 'Mala postura'],
    treatments: ['Ondas de choque', 'Terapia manual ortopédica', 'Ejercicios de fortalecimiento progresivo', 'Tecarterapia', 'Rehabilitación pre y post quirúrgica'],
    preventionTips: ['Fortalecer músculos del hombro', 'Calentar antes de actividad física', 'Evitar movimientos repetitivos excesivos', 'Mantener buena postura'],
  },
  {
    id: 'condromalacia-rotuliana',
    name: 'Condromalacia Rotuliana',
    alternateName: ['Patellofemoral Syndrome', 'Rodilla del Corredor', 'Síndrome Patelofemoral'],
    description: 'La condromalacia rotuliana es el reblandecimiento y deterioro del cartílago debajo de la rótula. Causa dolor frontal de rodilla, especialmente al subir escaleras, sentarse por tiempo prolongado o hacer sentadillas.',
    symptoms: ['Dolor frontal de rodilla', 'Dolor al subir o bajar escaleras', 'Dolor después de estar sentado', 'Crepitación al flexionar la rodilla', 'Sensación de inestabilidad'],
    causes: ['Desalineación de la rótula', 'Debilidad del cuádriceps', 'Sobrecarga deportiva', 'Pie plano', 'Trauma directo'],
    treatments: ['Fortalecimiento del cuádriceps', 'Terapia manual', 'Ejercicios de realineación patelar', 'Tecarterapia', 'Plantillas ortopédicas'],
    preventionTips: ['Fortalecer cuádriceps y glúteos', 'Usar calzado adecuado', 'Evitar sobrecargar la rodilla', 'Mantener peso saludable'],
  },
  {
    id: 'esguince-tobillo',
    name: 'Esguince de Tobillo',
    alternateName: ['Ankle Sprain', 'Torcedura de Tobillo', 'Lesión de Ligamentos del Tobillo'],
    description: 'El esguince de tobillo ocurre cuando los ligamentos que sostienen el tobillo se estiran o desgarran. Es una de las lesiones deportivas más comunes y puede variar de leve a severa.',
    symptoms: ['Dolor inmediato después de la lesión', 'Hinchazón del tobillo', 'Hematoma', 'Dificultad para caminar', 'Inestabilidad del tobillo'],
    causes: ['Pisar mal en superficie irregular', 'Caídas', 'Deportes con cambios de dirección', 'Calzado inadecuado', 'Debilidad muscular previa'],
    treatments: ['Protocolo RICE inicial', 'Ejercicios de propiocepción', 'Fortalecimiento de estabilizadores', 'Terapia manual', 'Vendaje funcional'],
    preventionTips: ['Fortalecer tobillos', 'Entrenar equilibrio y propiocepción', 'Usar calzado con buen soporte', 'Calentar antes del ejercicio'],
  },
  {
    id: 'artritis',
    name: 'Artritis y Artrosis',
    alternateName: ['Arthritis', 'Osteoarthritis', 'Desgaste Articular'],
    description: 'La artritis es la inflamación de las articulaciones, mientras que la artrosis es el desgaste del cartílago articular. Ambas condiciones causan dolor, rigidez y limitación del movimiento, especialmente en adultos mayores.',
    symptoms: ['Dolor articular', 'Rigidez matutina', 'Inflamación de las articulaciones', 'Disminución del rango de movimiento', 'Crepitación al mover la articulación'],
    causes: ['Envejecimiento', 'Sobrepeso', 'Lesiones previas', 'Factores genéticos', 'Uso excesivo de las articulaciones'],
    treatments: ['Ejercicio terapéutico adaptado', 'Terapia manual suave', 'Tecarterapia para reducir inflamación', 'Hidroterapia', 'Educación en manejo del dolor'],
    preventionTips: ['Mantener peso saludable', 'Ejercicio regular de bajo impacto', 'Proteger las articulaciones', 'Mantener músculos fuertes'],
  },
  {
    id: 'fibromialgia',
    name: 'Fibromialgia',
    alternateName: ['Fibromyalgia', 'Síndrome de Dolor Crónico Generalizado'],
    description: 'La fibromialgia es un síndrome de dolor crónico caracterizado por dolor musculoesquelético generalizado, fatiga y puntos sensibles en todo el cuerpo. Requiere un enfoque multidisciplinario.',
    symptoms: ['Dolor generalizado en todo el cuerpo', 'Fatiga persistente', 'Problemas de sueño', 'Dificultad de concentración', 'Puntos sensibles específicos'],
    causes: ['Desregulación del sistema nervioso central', 'Factores genéticos', 'Trauma físico o emocional', 'Infecciones', 'Estrés crónico'],
    treatments: ['Ejercicio aeróbico gradual', 'Terapia manual suave', 'Técnicas de relajación', 'Educación en manejo del dolor', 'Hidroterapia'],
    preventionTips: ['Manejar el estrés', 'Mantener rutina de sueño', 'Ejercicio regular moderado', 'Técnicas de relajación'],
  },
  {
    id: 'sindrome-tunel-carpiano',
    name: 'Síndrome del Túnel Carpiano',
    alternateName: ['Carpal Tunnel Syndrome', 'Atrapamiento del Nervio Mediano'],
    description: 'El síndrome del túnel carpiano ocurre cuando el nervio mediano se comprime en la muñeca. Causa dolor, hormigueo y debilidad en la mano, afectando principalmente a quienes hacen movimientos repetitivos.',
    symptoms: ['Hormigueo en dedos pulgar, índice y medio', 'Dolor nocturno en la mano', 'Debilidad para agarrar objetos', 'Sensación de hinchazón', 'Torpeza en movimientos finos'],
    causes: ['Movimientos repetitivos de muñeca', 'Trabajo con computadora', 'Embarazo', 'Diabetes', 'Artritis reumatoide'],
    treatments: ['Terapia manual de muñeca y antebrazo', 'Ejercicios de deslizamiento nervioso', 'Ergonomía del puesto de trabajo', 'Férula nocturna', 'Ondas de choque'],
    preventionTips: ['Configurar ergonómicamente el espacio de trabajo', 'Tomar descansos frecuentes', 'Ejercicios de estiramiento de muñeca', 'Mantener muñecas en posición neutra'],
  },
  {
    id: 'hernia-discal',
    name: 'Hernia Discal',
    alternateName: ['Herniated Disc', 'Disco Herniado', 'Protrusión Discal'],
    description: 'La hernia discal ocurre cuando el núcleo gelatinoso de un disco intervertebral se sale a través de una fisura en el anillo exterior. Puede comprimir nervios causando dolor irradiado, debilidad y hormigueo.',
    symptoms: ['Dolor que irradia a pierna (ciática) o brazo', 'Hormigueo y adormecimiento', 'Debilidad muscular', 'Dolor al toser o estornudar', 'Dolor que empeora al sentarse'],
    causes: ['Degeneración por edad', 'Levantar peso incorrectamente', 'Trauma', 'Movimientos de torsión', 'Sobrepeso'],
    treatments: ['Terapia manual especializada', 'Ejercicios de estabilización', 'Tracción vertebral', 'Ondas de choque', 'Educación postural'],
    preventionTips: ['Fortalecer el core', 'Levantar peso correctamente', 'Mantener peso saludable', 'Evitar estar sentado prolongadamente'],
  },
  {
    id: 'caidas-adultos-mayores',
    name: 'Prevención de Caídas en Adultos Mayores',
    alternateName: ['Fall Prevention', 'Equilibrio en Tercera Edad', 'Estabilidad en Adultos Mayores'],
    description: 'Las caídas son una causa principal de lesiones en adultos mayores. La fisioterapia geriátrica se enfoca en mejorar el equilibrio, la fuerza y la confianza para prevenir caídas y mantener la independencia.',
    symptoms: ['Miedo a caerse', 'Inestabilidad al caminar', 'Mareos', 'Debilidad en piernas', 'Historia de caídas previas'],
    causes: ['Debilidad muscular', 'Problemas de equilibrio', 'Efectos de medicamentos', 'Problemas de visión', 'Peligros en el hogar'],
    treatments: ['Ejercicios de equilibrio', 'Fortalecimiento de miembros inferiores', 'Entrenamiento de marcha', 'Evaluación del hogar', 'Educación en seguridad'],
    preventionTips: ['Ejercicio regular', 'Revisión de medicamentos', 'Iluminación adecuada en casa', 'Eliminar obstáculos', 'Usar calzado seguro'],
  },
  {
    id: 'osteoporosis',
    name: 'Osteoporosis',
    alternateName: ['Bone Loss', 'Pérdida de Masa Ósea', 'Huesos Frágiles'],
    description: 'La osteoporosis es la pérdida de densidad ósea que hace los huesos más frágiles y susceptibles a fracturas. El ejercicio supervisado es fundamental para mantener la salud ósea y prevenir complicaciones.',
    symptoms: ['Pérdida de altura', 'Postura encorvada', 'Fracturas con mínimo trauma', 'Dolor de espalda por fracturas vertebrales'],
    causes: ['Envejecimiento', 'Menopausia', 'Falta de ejercicio', 'Deficiencia de calcio y vitamina D', 'Uso prolongado de corticoides'],
    treatments: ['Ejercicios de carga de peso', 'Fortalecimiento muscular', 'Ejercicios de equilibrio', 'Educación en prevención de caídas', 'Ejercicios posturales'],
    preventionTips: ['Ejercicio regular con carga de peso', 'Consumir calcio y vitamina D', 'Evitar tabaco y alcohol excesivo', 'Exámenes de densitometría'],
  },
  {
    id: 'rehabilitacion-post-cirugia-rodilla',
    name: 'Rehabilitación Post Cirugía de Rodilla',
    alternateName: ['Knee Surgery Recovery', 'Rehabilitación de Prótesis de Rodilla', 'Recuperación de Artroscopia'],
    description: 'La rehabilitación después de cirugía de rodilla (artroscopia, ligamento cruzado anterior, prótesis) es fundamental para recuperar la función completa. Un programa personalizado acelera la recuperación y previene complicaciones.',
    symptoms: ['Dolor post-quirúrgico', 'Inflamación', 'Rigidez articular', 'Debilidad muscular', 'Dificultad para caminar'],
    causes: ['Lesión de ligamento cruzado anterior', 'Desgaste articular severo', 'Lesiones de menisco', 'Fracturas'],
    treatments: ['Movilización temprana', 'Ejercicios de rango de movimiento', 'Fortalecimiento progresivo', 'Entrenamiento de marcha', 'Terapia manual'],
    preventionTips: ['Seguir indicaciones del cirujano', 'Asistir a todas las sesiones', 'Hacer ejercicios en casa', 'No acelerar el proceso'],
  },
  {
    id: 'rehabilitacion-post-cirugia-cadera',
    name: 'Rehabilitación Post Cirugía de Cadera',
    alternateName: ['Hip Surgery Recovery', 'Rehabilitación de Prótesis de Cadera', 'Recuperación de Artroplastia'],
    description: 'La rehabilitación después de cirugía de cadera es esencial para recuperar la movilidad y la independencia. El programa incluye ejercicios específicos, entrenamiento de marcha y fortalecimiento progresivo.',
    symptoms: ['Dolor post-quirúrgico', 'Dificultad para caminar', 'Debilidad en la pierna operada', 'Miedo al movimiento'],
    causes: ['Fractura de cadera', 'Artrosis severa', 'Necrosis avascular', 'Displasia de cadera'],
    treatments: ['Movilización temprana segura', 'Ejercicios de fortalecimiento', 'Entrenamiento de marcha con ayudas', 'Ejercicios de equilibrio', 'Educación en precauciones'],
    preventionTips: ['Seguir precauciones de movimiento', 'Usar ayudas según indicación', 'Ejercicio diario', 'Prevenir caídas'],
  },
  {
    id: 'ciatica',
    name: 'Ciática',
    alternateName: ['Sciatica', 'Dolor del Nervio Ciático', 'Radiculopatía Lumbar'],
    description: 'La ciática es el dolor que irradia a lo largo del nervio ciático, desde la espalda baja hasta la pierna. Generalmente afecta un solo lado del cuerpo y puede causar debilidad y hormigueo.',
    symptoms: ['Dolor que va de la espalda baja a la pierna', 'Hormigueo en la pierna o pie', 'Debilidad muscular', 'Dolor al sentarse', 'Dolor punzante al levantarse'],
    causes: ['Hernia discal', 'Estenosis espinal', 'Síndrome piriforme', 'Espondilolistesis', 'Trauma'],
    treatments: ['Terapia manual especializada', 'Ejercicios de McKenzie', 'Tracción lumbar', 'Ondas de choque', 'Ejercicios de neurodinamia'],
    preventionTips: ['Fortalecer el core', 'Mantener buena postura', 'Evitar estar sentado prolongadamente', 'Ejercicio regular'],
  },
  {
    id: 'bursitis',
    name: 'Bursitis',
    alternateName: ['Bursitis de Cadera', 'Bursitis de Hombro', 'Bursitis de Rodilla'],
    description: 'La bursitis es la inflamación de las bursas, pequeñas bolsas llenas de líquido que amortiguan huesos, tendones y músculos cerca de las articulaciones. Causa dolor y limitación del movimiento.',
    symptoms: ['Dolor localizado en la articulación', 'Sensibilidad al tocar', 'Hinchazón', 'Rigidez articular', 'Dolor que empeora con el movimiento'],
    causes: ['Movimientos repetitivos', 'Presión prolongada sobre la articulación', 'Lesiones', 'Infecciones', 'Artritis'],
    treatments: ['Tecarterapia', 'Ondas de choque', 'Terapia manual', 'Ejercicios de fortalecimiento', 'Modificación de actividades'],
    preventionTips: ['Evitar movimientos repetitivos', 'Usar protección en actividades de riesgo', 'Fortalecer músculos alrededor', 'Tomar descansos frecuentes'],
  },
];

// FAQ data for AEO (Answer Engine Optimization)
const lesionesFAQs = [
  {
    question: '¿Cuáles son las lesiones más comunes que trata la fisioterapia?',
    answer: 'Las lesiones más comunes incluyen fascitis plantar, tendinitis de Aquiles, epicondilitis (codo de tenista), dolor lumbar, dolor cervical, lesiones del manguito rotador, esguinces de tobillo y condromalacia rotuliana. También tratamos condiciones crónicas como artritis, fibromialgia y rehabilitación post-quirúrgica de rodilla y cadera.',
  },
  {
    question: '¿Cómo sé si necesito fisioterapia para mi lesión?',
    answer: 'Deberías considerar fisioterapia si tienes dolor persistente por más de una semana, limitación de movimiento, debilidad muscular, dolor que interfiere con actividades diarias, recuperación de cirugía, o si quieres prevenir lesiones. Una evaluación profesional determina el mejor plan de tratamiento para tu condición específica.',
  },
  {
    question: '¿Qué tratamientos ofrece Physical Care para lesiones deportivas?',
    answer: 'Physical Care ofrece ondas de choque extracorpóreas (ESWT), magnetotransducción (EMTT con Magnetolith), tecarterapia, terapia manual ortopédica, ejercicio terapéutico, y programas de retorno al deporte. Somos especialistas en tendinopatías, lesiones musculares y rehabilitación deportiva avanzada.',
  },
  {
    question: '¿Cuánto tiempo toma recuperarse de una lesión con fisioterapia?',
    answer: 'El tiempo de recuperación varía según la lesión. Condiciones agudas como esguinces leves mejoran en 2-4 semanas. Tendinopatías crónicas pueden requerir 6-12 semanas. Rehabilitación post-quirúrgica típicamente toma 3-6 meses. Durante la evaluación inicial establecemos expectativas realistas basadas en tu condición.',
  },
  {
    question: '¿Qué es la fascitis plantar y cómo se trata?',
    answer: 'La fascitis plantar es la inflamación de la fascia plantar que causa dolor intenso en el talón, especialmente al dar los primeros pasos. Se trata efectivamente con ondas de choque extracorpóreas, ejercicios de estiramiento, terapia manual, y plantillas ortopédicas personalizadas. Con tratamiento adecuado, la mayoría de pacientes mejora en 4-8 semanas.',
  },
  {
    question: '¿Qué tipo de fisioterapia necesitan los adultos mayores?',
    answer: 'Los adultos mayores se benefician de fisioterapia geriátrica enfocada en prevención de caídas, mejora del equilibrio, fortalecimiento muscular, manejo de artritis y osteoporosis, y mantenimiento de la independencia funcional. Los programas son adaptados a las capacidades individuales para un envejecimiento activo y saludable.',
  },
  {
    question: '¿Cuándo necesito rehabilitación después de una cirugía?',
    answer: 'La rehabilitación post-quirúrgica debe iniciar lo antes posible según las indicaciones del cirujano. Para cirugías de rodilla y cadera, típicamente comienza dentro de los primeros días. La fisioterapia temprana acelera la recuperación, previene complicaciones como rigidez articular, y ayuda a recuperar la función completa.',
  },
  {
    question: '¿Las ondas de choque son efectivas para lesiones crónicas?',
    answer: 'Sí, las ondas de choque extracorpóreas (ESWT) son altamente efectivas para lesiones crónicas que no responden a tratamientos convencionales. Estimulan la regeneración tisular y reducen el dolor en condiciones como fascitis plantar crónica, tendinitis calcificante, epicondilitis y tendinopatías que llevan meses o años sin mejorar.',
  },
  {
    question: '¿Qué es el dolor lumbar crónico y cómo se maneja?',
    answer: 'El dolor lumbar crónico persiste por más de 12 semanas. Se maneja con un enfoque multimodal que incluye terapia manual, ejercicios de estabilización del core, educación postural, y técnicas de manejo del dolor. El objetivo es mejorar la función, reducir el dolor y prevenir recurrencias mediante ejercicio regular y cambios de hábitos.',
  },
  {
    question: '¿Physical Care puede ayudarme con mi hernia discal?',
    answer: 'Sí, la mayoría de hernias discales se manejan exitosamente con fisioterapia conservadora. Utilizamos terapia manual especializada, ejercicios de estabilización, tracción vertebral y ondas de choque. El 80-90% de pacientes mejoran sin cirugía. Si los síntomas neurológicos son severos, coordinamos con especialistas.',
  },
  {
    question: '¿Cuál es la diferencia entre tendinitis y tendinopatía?',
    answer: 'Tendinitis implica inflamación aguda del tendón, mientras que tendinopatía es un término más amplio que incluye cambios degenerativos crónicos. Las tendinopatías crónicas requieren un enfoque diferente con ejercicios excéntricos, ondas de choque y carga progresiva, ya que la inflamación ya no es el problema principal.',
  },
  {
    question: '¿Cómo prevenir lesiones deportivas comunes?',
    answer: 'La prevención incluye calentamiento adecuado, fortalecimiento de músculos estabilizadores, progresión gradual del entrenamiento, descanso apropiado, uso de equipo correcto, y técnica deportiva adecuada. Un fisioterapeuta puede evaluar desequilibrios y crear un programa preventivo personalizado.',
  },
];

export const metadata: Metadata = {
  title: 'Lesiones y Condiciones Tratadas | Fisioterapia en Costa Rica | Physical Care',
  description:
    'Tratamiento especializado de lesiones: fascitis plantar, tendinitis, dolor lumbar, cervical, hernia discal, esguinces, rehabilitación post-quirúrgica, artritis y más. Ondas de choque, tecarterapia y terapia manual en San Pedro, Costa Rica.',
  keywords: [
    // Primary injury keywords
    'tratamiento fascitis plantar costa rica',
    'tendinitis tratamiento',
    'dolor de espalda fisioterapia',
    'dolor lumbar tratamiento',
    'dolor cervical tratamiento',
    'hernia discal fisioterapia',
    'ciatica tratamiento',
    'esguince tobillo rehabilitacion',
    'lesion manguito rotador',
    'epicondilitis tratamiento',
    'codo de tenista fisioterapia',
    'condromalacia rotuliana',
    // Treatment keywords
    'ondas de choque para tendinitis',
    'tecarterapia costa rica',
    'terapia manual ortopedica',
    'rehabilitacion deportiva',
    // Post-surgery
    'rehabilitacion cirugia rodilla',
    'rehabilitacion cirugia cadera',
    'fisioterapia post operatoria',
    // Geriatric
    'fisioterapia adultos mayores',
    'prevencion caidas adultos mayores',
    'artritis tratamiento',
    'artrosis fisioterapia',
    'osteoporosis ejercicios',
    // Chronic conditions
    'fibromialgia tratamiento',
    'dolor cronico fisioterapia',
    'tunel carpiano tratamiento',
    'bursitis tratamiento',
    // Location
    'fisioterapia san pedro',
    'fisioterapia san jose',
    'lesiones deportivas costa rica',
  ],
  alternates: {
    canonical: 'https://physicalcarefisioterapia.com/lesiones-y-condiciones',
  },
  openGraph: {
    title: 'Lesiones y Condiciones Tratadas | Physical Care Fisioterapia Costa Rica',
    description:
      'Especialistas en tratamiento de lesiones: fascitis plantar, tendinitis, dolor de espalda, hernias discales, rehabilitación post-quirúrgica. Ondas de choque, tecarterapia y tecnología avanzada en San Pedro.',
    url: 'https://physicalcarefisioterapia.com/lesiones-y-condiciones',
    type: 'website',
    locale: 'es_CR',
  },
};

export default function Page() {
  return (
    <>
      <BreadcrumbSchema items={breadcrumbItems} />
      <MedicalConditionSchema conditions={condicionesTratadas} />
      <FAQSchema faqs={lesionesFAQs} id="lesiones-faq-schema" />
      <LesionesCondicionesPage conditions={condicionesTratadas} faqs={lesionesFAQs} />
    </>
  );
}
