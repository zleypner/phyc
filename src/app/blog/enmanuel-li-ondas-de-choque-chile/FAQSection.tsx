'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

// FAQ data for Chile article - optimized for AEO (Answer Engine Optimization)
const faqData = [
  {
    question: '¿Qué son las ondas de choque y cómo funcionan?',
    answer:
      'Las ondas de choque son pulsos acústicos de alta energía que estimulan la regeneración tisular, aumentan el flujo sanguíneo y reducen el dolor. Existen dos tipos principales: focales (para tratamiento de puntos específicos profundos) y radiales (para áreas más amplias y superficiales). Son muy efectivas para tendinopatías, fascitis plantar, epicondilitis y calcificaciones.',
  },
  {
    question: '¿Dónde conseguir tratamiento de ondas de choque en Costa Rica?',
    answer:
      'Physical Care Fisioterapia, ubicada en San Pedro de Montes de Oca, San José, ofrece tratamiento con ondas de choque focales y radiales STORZ MEDICAL. El equipo está liderado por el MSc. Enmanuel Li Torres, quien cuenta con certificación internacional y capacitación en Chile en estas tecnologías. Contacta al +506 8733-7942.',
  },
  {
    question: '¿Por qué el MSc. Enmanuel Li Torres fue invitado a Chile?',
    answer:
      'El MSc. Enmanuel Li Torres fue invitado a Chile como instructor experto certificado por STORZ MEDICAL para impartir capacitación avanzada en ondas de choque focales y radiales. Su experiencia de más de 15 años y su rol como capacitador internacional lo posicionan como referente en Latinoamérica.',
  },
  {
    question: '¿Cuántas sesiones de ondas de choque necesito?',
    answer:
      'El número de sesiones varía según cada paciente y su condición específica. Durante el diagnóstico inicial, evaluamos tu caso y te damos un aproximado de cuántas sesiones podrías necesitar. Cada persona responde diferente al tratamiento, por eso es importante la evaluación personalizada antes de definir un plan.',
  },
  {
    question: '¿Las ondas de choque duelen?',
    answer:
      'Las ondas de choque pueden causar molestias durante el tratamiento, especialmente en zonas inflamadas o sensibles. Sin embargo, la intensidad se ajusta según la tolerancia del paciente y la mayoría reporta un dolor manejable. El beneficio terapéutico supera ampliamente la incomodidad temporal del procedimiento.',
  },
  {
    question: '¿Qué condiciones se pueden tratar con ondas de choque?',
    answer:
      'Las ondas de choque son muy efectivas para: fascitis plantar, tendinitis de Aquiles, epicondilitis (codo de tenista), tendinitis del manguito rotador, tendinitis calcificante, síndrome de estrés tibial, bursitis trocantérea, contracturas musculares crónicas y puntos gatillo. También se utilizan en rehabilitación deportiva.',
  },
  {
    question: '¿Cuál es la diferencia entre ondas de choque focales y radiales?',
    answer:
      'Las ondas de choque focales concentran la energía en un punto específico a mayor profundidad (hasta 12cm), ideales para tendones y calcificaciones. Las ondas radiales dispersan la energía en un área más amplia y superficial (hasta 5cm), efectivas para músculos, fascitis y puntos gatillo. En Physical Care utilizamos ambos tipos según la condición.',
  },
  {
    question: '¿Physical Care es el único centro con certificación STORZ MEDICAL en Costa Rica?',
    answer:
      'Physical Care Fisioterapia cuenta con el único equipo Magnetolith EMTT de STORZ MEDICAL en Costa Rica, además de equipos de ondas de choque focales y radiales de la misma marca. El MSc. Enmanuel Li Torres es instructor certificado por STORZ MEDICAL y ha impartido capacitaciones internacionales en Argentina, Colombia y Chile.',
  },
  {
    question: '¿Las ondas de choque sirven para fascitis plantar?',
    answer:
      'Sí, las ondas de choque son uno de los tratamientos más efectivos para la fascitis plantar. Estudios clínicos muestran tasas de éxito superiores al 85%. El tratamiento estimula la regeneración del tejido fascial, reduce la inflamación crónica y alivia el dolor. En Physical Care utilizamos ondas de choque radiales combinadas con focales para obtener los mejores resultados.',
  },
  {
    question: '¿Cuánto cuesta el tratamiento con ondas de choque en Costa Rica?',
    answer:
      'El costo del tratamiento varía según la condición y el número de sesiones necesarias. En Physical Care realizamos una evaluación inicial donde determinamos el plan de tratamiento personalizado y te informamos sobre la inversión. Contáctanos al +506 8733-7942 para agendar tu evaluación.',
  },
  {
    question: '¿Dónde queda Physical Care Fisioterapia?',
    answer:
      'Physical Care Fisioterapia está ubicada en San Pedro de Montes de Oca, San José, Costa Rica. Estamos a 150 metros norte de Perimercados Vargas Araya. Contamos con parqueo disponible. Nuestro horario es de lunes a viernes de 10:00 a 20:00 y sábados de 8:00 a 13:00.',
  },
];

function FAQItem({
  question,
  answer,
  isOpen,
  onClick,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        onClick={onClick}
        className="w-full py-6 flex items-center justify-between text-left hover:text-[#1E88A8] transition-colors"
        aria-expanded={isOpen}
      >
        <span className="text-lg font-semibold text-[#0E3A4A] pr-4">{question}</span>
        <ChevronDown
          className={`w-5 h-5 text-[#1E88A8] flex-shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="pb-6 text-[#64748B] leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="mt-16 pt-12 border-t border-gray-200">
      <h2 className="text-2xl sm:text-3xl font-bold text-[#0E3A4A] mb-8">
        Preguntas frecuentes sobre ondas de choque
      </h2>
      <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8">
        {faqData.map((faq, index) => (
          <FAQItem
            key={index}
            question={faq.question}
            answer={faq.answer}
            isOpen={openIndex === index}
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          />
        ))}
      </div>
    </section>
  );
}
