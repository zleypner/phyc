'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Check,
  AlertCircle,
  Stethoscope,
  Activity,
  Shield,
  ChevronDown,
  ChevronUp,
  Search,
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

// WhatsApp SVG Icon
const WhatsAppIcon = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

// Types
interface MedicalCondition {
  id: string;
  name: string;
  alternateName?: string[];
  description: string;
  symptoms: string[];
  causes: string[];
  treatments: string[];
  preventionTips: string[];
}

interface FAQItem {
  question: string;
  answer: string;
}

interface LesionesCondicionesPageProps {
  conditions: MedicalCondition[];
  faqs: FAQItem[];
}

// Categories for filtering
const categories = [
  { id: 'all', name: 'Todas', icon: Activity },
  { id: 'musculoskeletal', name: 'Musculoesqueléticas', icon: Stethoscope },
  { id: 'sports', name: 'Deportivas', icon: Activity },
  { id: 'geriatric', name: 'Adulto Mayor', icon: Shield },
  { id: 'postop', name: 'Post-Quirúrgicas', icon: Stethoscope },
];

// Categorize conditions
const categorizeCondition = (id: string): string[] => {
  const mapping: Record<string, string[]> = {
    'fascitis-plantar': ['musculoskeletal', 'sports'],
    'tendinitis-aquiles': ['musculoskeletal', 'sports'],
    'epicondilitis': ['musculoskeletal', 'sports'],
    'dolor-lumbar': ['musculoskeletal'],
    'dolor-cervical': ['musculoskeletal'],
    'lesion-manguito-rotador': ['musculoskeletal', 'sports'],
    'condromalacia-rotuliana': ['musculoskeletal', 'sports'],
    'esguince-tobillo': ['sports'],
    'artritis': ['musculoskeletal', 'geriatric'],
    'fibromialgia': ['musculoskeletal'],
    'sindrome-tunel-carpiano': ['musculoskeletal'],
    'hernia-discal': ['musculoskeletal'],
    'caidas-adultos-mayores': ['geriatric'],
    'osteoporosis': ['geriatric'],
    'rehabilitacion-post-cirugia-rodilla': ['postop'],
    'rehabilitacion-post-cirugia-cadera': ['postop'],
    'ciatica': ['musculoskeletal'],
    'bursitis': ['musculoskeletal'],
  };
  return mapping[id] || ['musculoskeletal'];
};

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

// Hero Section
function HeroSection() {
  return (
    <section className="relative min-h-[85vh] lg:min-h-[90vh] overflow-hidden flex items-center">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A2E38] via-[#0E3D4A] to-[#156378]" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 70% 50%, rgba(53, 183, 200, 0.15) 0%, transparent 60%)',
          }}
        />
      </div>

      {/* Floating elements */}
      <motion.div
        animate={{ y: [0, -20, 0], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[20%] right-[10%] w-[300px] h-[300px] lg:w-[450px] lg:h-[450px] rounded-full bg-[#35B7C8]/10 blur-[100px] z-10"
      />
      <motion.div
        animate={{ y: [0, 15, 0], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-[30%] left-[5%] w-[200px] h-[200px] lg:w-[350px] lg:h-[350px] rounded-full bg-[#5EEAD4]/8 blur-[80px] z-10"
      />

      {/* Content */}
      <div className="relative z-20 w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 pt-32 pb-20 lg:pt-40 lg:pb-28">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Badge */}
          <motion.div variants={fadeInUp} className="mb-8">
            <span className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/[0.12] text-white/90 text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-[#5EEAD4] animate-pulse" />
              Guía Completa de Lesiones
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeInUp}
            className="condition-name text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-[-0.02em] mb-8"
          >
            Lesiones y Condiciones{' '}
            <span className="bg-gradient-to-r from-[#5EEAD4] via-[#67E8F9] to-[#5EEAD4] bg-clip-text text-transparent">
              que Tratamos
            </span>
          </motion.h1>

          {/* Subtitle - AEO optimized */}
          <motion.p
            variants={fadeInUp}
            className="condition-description text-lg sm:text-xl lg:text-2xl text-white/70 leading-relaxed mb-12 max-w-3xl mx-auto"
          >
            Especialistas en fisioterapia para fascitis plantar, tendinitis, dolor lumbar, hernia discal,
            lesiones deportivas, rehabilitación post-quirúrgica y atención geriátrica.
            Tratamientos con ondas de choque, tecarterapia y tecnología avanzada en Costa Rica.
          </motion.p>

          {/* Stats */}
          <motion.div
            variants={fadeInUp}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-3xl mx-auto"
          >
            {[
              { value: '18+', label: 'Condiciones' },
              { value: '15+', label: 'Años Experiencia' },
              { value: '450+', label: 'Pacientes Satisfechos' },
              { value: '95%', label: 'Tasa de Éxito' },
            ].map((stat, i) => (
              <div key={i} className="text-center p-4 rounded-2xl bg-white/5 backdrop-blur-sm">
                <div className="text-2xl sm:text-3xl font-bold text-[#5EEAD4]">{stat.value}</div>
                <div className="text-sm text-white/60">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
          >
            <a
              href="https://wa.me/50687337942?text=Hola!%20Tengo%20una%20lesión%20y%20necesito%20evaluación."
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 h-14 sm:h-16 w-full sm:w-auto px-8 lg:px-10 bg-[#1E88A8] text-white rounded-full font-semibold text-base lg:text-lg shadow-xl shadow-[#1E88A8]/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#1E88A8]/30 hover:bg-[#35B7C8]"
            >
              Evaluar Mi Lesión
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#condiciones"
              className="group inline-flex items-center justify-center gap-3 h-14 sm:h-16 w-full sm:w-auto px-8 lg:px-10 bg-white/10 text-white rounded-full font-semibold text-base lg:text-lg backdrop-blur-sm border border-white/20 transition-all duration-300 hover:-translate-y-1 hover:bg-white/20"
            >
              Ver Condiciones
              <ChevronDown size={18} />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-10" />
    </section>
  );
}

// Introduction Section - AEO Optimized
function IntroductionSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="max-w-4xl mx-auto"
        >
          <motion.div variants={fadeInUp} className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E88A8]/10 text-[#1E88A8] text-sm font-semibold mb-6">
              Fisioterapia Basada en Evidencia
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0E3A4A] leading-[1.15] tracking-[-0.02em] mb-6">
              ¿Qué lesiones trata la fisioterapia?
            </h2>
          </motion.div>

          {/* AEO-optimized content blocks */}
          <motion.div variants={fadeInUp} className="prose prose-lg max-w-none">
            <p className="text-lg text-[#64748B] leading-relaxed mb-6">
              <strong>La fisioterapia es el tratamiento de primera línea para lesiones musculoesqueléticas,
              dolor crónico y rehabilitación.</strong> En Physical Care Costa Rica, tratamos más de 18 condiciones
              diferentes utilizando tecnología de vanguardia como ondas de choque extracorpóreas (ESWT),
              magnetotransducción (EMTT) y tecarterapia.
            </p>
            <p className="text-lg text-[#64748B] leading-relaxed mb-6">
              Nuestros fisioterapeutas especializados atienden desde <strong>lesiones deportivas agudas</strong> como
              esguinces y tendinitis, hasta <strong>condiciones crónicas</strong> como fascitis plantar, hernia discal
              y fibromialgia. También ofrecemos programas especializados de <strong>fisioterapia geriátrica</strong> para
              adultos mayores enfocados en prevención de caídas, artritis y osteoporosis.
            </p>
            <p className="text-lg text-[#64748B] leading-relaxed">
              Cada tratamiento es personalizado según la evaluación inicial, considerando su historial médico,
              nivel de actividad y objetivos de recuperación. <strong>El 95% de nuestros pacientes reportan mejora
              significativa</strong> en las primeras 4-6 semanas de tratamiento.
            </p>
          </motion.div>

          {/* Quick links to common conditions */}
          <motion.div variants={fadeInUp} className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'Fascitis Plantar', href: '#fascitis-plantar' },
              { name: 'Dolor Lumbar', href: '#dolor-lumbar' },
              { name: 'Tendinitis', href: '#tendinitis-aquiles' },
              { name: 'Adultos Mayores', href: '#caidas-adultos-mayores' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="p-4 rounded-xl bg-[#F4F7F8] hover:bg-[#1E88A8]/10 transition-colors text-center"
              >
                <span className="text-sm font-medium text-[#0E3A4A]">{link.name}</span>
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// Conditions Grid Section
function ConditionsSection({ conditions }: { conditions: MedicalCondition[] }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCondition, setExpandedCondition] = useState<string | null>(null);

  const filteredConditions = conditions.filter((condition) => {
    const matchesCategory =
      activeCategory === 'all' || categorizeCondition(condition.id).includes(activeCategory);
    const matchesSearch =
      condition.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      condition.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      condition.alternateName?.some((name) =>
        name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  return (
    <section ref={ref} id="condiciones" className="py-20 md:py-28 bg-[#F4F7F8]">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
        >
          {/* Header */}
          <motion.div variants={fadeInUp} className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0E3A4A] leading-[1.15] tracking-[-0.02em] mb-6">
              Condiciones que Tratamos
            </h2>
            <p className="text-lg text-[#64748B] max-w-2xl mx-auto">
              Explore nuestra guía completa de lesiones y condiciones. Haga clic en cualquier
              condición para ver síntomas, tratamientos y tiempo de recuperación.
            </p>
          </motion.div>

          {/* Search and Filter */}
          <motion.div variants={fadeInUp} className="mb-10">
            {/* Search */}
            <div className="relative max-w-md mx-auto mb-6">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]" />
              <input
                type="text"
                placeholder="Buscar lesión o condición..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full border border-[#E2E8F0] bg-white focus:outline-none focus:ring-2 focus:ring-[#1E88A8]/20 focus:border-[#1E88A8] transition-all"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      activeCategory === category.id
                        ? 'bg-[#1E88A8] text-white'
                        : 'bg-white text-[#64748B] hover:bg-[#1E88A8]/10'
                    }`}
                  >
                    <Icon size={16} />
                    {category.name}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Conditions Grid */}
          <motion.div variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredConditions.map((condition) => (
              <motion.div
                key={condition.id}
                id={condition.id}
                variants={fadeInUp}
                className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden"
              >
                {/* Card Header */}
                <button
                  onClick={() =>
                    setExpandedCondition(expandedCondition === condition.id ? null : condition.id)
                  }
                  className="w-full p-6 text-left"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="condition-name text-xl font-bold text-[#0E3A4A] mb-2">
                        {condition.name}
                      </h3>
                      {condition.alternateName && condition.alternateName.length > 0 && (
                        <p className="text-sm text-[#64748B] mb-3">
                          También conocido como: {condition.alternateName.slice(0, 2).join(', ')}
                        </p>
                      )}
                      <p className="condition-description text-[#64748B] text-sm leading-relaxed line-clamp-2">
                        {condition.description}
                      </p>
                    </div>
                    <div className="flex-shrink-0 ml-4">
                      {expandedCondition === condition.id ? (
                        <ChevronUp className="w-5 h-5 text-[#1E88A8]" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-[#64748B]" />
                      )}
                    </div>
                  </div>

                </button>

                {/* Expanded Content */}
                <AnimatePresence>
                  {expandedCondition === condition.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 space-y-5 border-t border-[#E2E8F0] pt-5">
                        {/* Symptoms */}
                        <div>
                          <h4 className="flex items-center gap-2 text-sm font-semibold text-[#0E3A4A] mb-3">
                            <AlertCircle size={14} className="text-[#F59E0B]" />
                            Síntomas
                          </h4>
                          <ul className="space-y-2">
                            {condition.symptoms.map((symptom, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-[#64748B]">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] mt-1.5 flex-shrink-0" />
                                {symptom}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Treatments */}
                        <div>
                          <h4 className="flex items-center gap-2 text-sm font-semibold text-[#0E3A4A] mb-3">
                            <Stethoscope size={14} className="text-[#1E88A8]" />
                            Tratamientos en Physical Care
                          </h4>
                          <ul className="space-y-2">
                            {condition.treatments.map((treatment, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-[#64748B]">
                                <Check size={14} className="text-[#1E88A8] mt-0.5 flex-shrink-0" />
                                <span className="condition-treatments">{treatment}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Prevention */}
                        <div>
                          <h4 className="flex items-center gap-2 text-sm font-semibold text-[#0E3A4A] mb-3">
                            <Shield size={14} className="text-[#5EEAD4]" />
                            Prevención
                          </h4>
                          <ul className="space-y-2">
                            {condition.preventionTips.slice(0, 3).map((tip, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-[#64748B]">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#5EEAD4] mt-1.5 flex-shrink-0" />
                                {tip}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* CTA */}
                        <a
                          href={`https://wa.me/50687337942?text=Hola!%20Tengo%20${encodeURIComponent(condition.name)}%20y%20necesito%20evaluación.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 w-full py-3 bg-[#25D366] text-white rounded-xl font-medium text-sm hover:bg-[#20BA5C] transition-colors"
                        >
                          <WhatsAppIcon className="w-4 h-4" />
                          Consultar sobre {condition.name}
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>

          {/* No results */}
          {filteredConditions.length === 0 && (
            <div className="text-center py-12">
              <p className="text-[#64748B]">No se encontraron condiciones que coincidan con su búsqueda.</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setActiveCategory('all');
                }}
                className="mt-4 text-[#1E88A8] font-medium hover:underline"
              >
                Limpiar filtros
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

// FAQ Section - AEO Optimized
function FAQSection({ faqs }: { faqs: FAQItem[] }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  return (
    <section ref={ref} className="py-20 md:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E88A8]/10 text-[#1E88A8] text-sm font-semibold mb-6">
              Preguntas Frecuentes
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0E3A4A] leading-[1.15] tracking-[-0.02em] mb-6">
              Lo que nuestros pacientes preguntan
            </h2>
            <p className="text-lg text-[#64748B]">
              Respuestas a las preguntas más comunes sobre lesiones y tratamientos de fisioterapia.
            </p>
          </motion.div>

          <motion.div variants={staggerContainer} className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="border border-[#E2E8F0] rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F4F7F8] transition-colors"
                >
                  <span className="text-lg font-semibold text-[#0E3A4A]">{faq.question}</span>
                  {openFAQ === index ? (
                    <ChevronUp className="w-5 h-5 text-[#1E88A8] flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#64748B] flex-shrink-0" />
                  )}
                </button>
                <AnimatePresence>
                  {openFAQ === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-5 text-[#64748B] leading-relaxed">{faq.answer}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// Final CTA Section
function FinalCTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0E3A4A] via-[#156378] to-[#1E88A8]" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(94, 234, 212, 0.12) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-[1000px] mx-auto px-6 sm:px-8 lg:px-12 text-center">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
        >
          <motion.h2
            variants={fadeInUp}
            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-[1.15] tracking-[-0.02em] mb-6"
          >
            ¿Tiene una lesión que lo limita?
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            className="text-lg sm:text-xl lg:text-2xl text-white/75 leading-relaxed mb-10 max-w-3xl mx-auto"
          >
            No deje que el dolor controle su vida. Nuestros fisioterapeutas especializados
            pueden ayudarle a recuperar su movilidad y calidad de vida con tratamientos
            personalizados y tecnología de vanguardia.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
          >
            <a
              href="https://wa.me/50687337942?text=Hola!%20Tengo%20una%20lesión%20y%20quiero%20agendar%20una%20evaluación."
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 h-14 sm:h-16 w-full sm:w-auto px-8 lg:px-10 bg-white text-[#0E3A4A] rounded-full font-semibold text-base lg:text-lg shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              Agendar Evaluación Gratuita
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="https://wa.me/50687337942"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 h-14 sm:h-16 w-full sm:w-auto px-8 lg:px-10 bg-[#25D366] text-white rounded-full font-semibold text-base lg:text-lg shadow-xl shadow-[#25D366]/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#25D366]/30 hover:bg-[#20BA5C]"
            >
              <WhatsAppIcon className="w-5 h-5" />
              WhatsApp: 8733-7942
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.div variants={fadeInUp} className="mt-12 flex flex-wrap justify-center gap-6 text-white/60 text-sm">
            <span className="flex items-center gap-2">
              <Check size={16} className="text-[#5EEAD4]" />
              15+ años de experiencia
            </span>
            <span className="flex items-center gap-2">
              <Check size={16} className="text-[#5EEAD4]" />
              Tecnología STORZ MEDICAL
            </span>
            <span className="flex items-center gap-2">
              <Check size={16} className="text-[#5EEAD4]" />
              Referente internacional
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// Main Page Component
export default function LesionesCondicionesPage({ conditions, faqs }: LesionesCondicionesPageProps) {
  return (
    <div className="overflow-x-hidden">
      <Header />
      <main>
        <HeroSection />
        <IntroductionSection />
        <ConditionsSection conditions={conditions} />
        <FAQSection faqs={faqs} />
        <FinalCTASection />
      </main>
      <Footer />
    </div>
  );
}
