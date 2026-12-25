import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
  ArrowRight,
  Clock,
  User,
  ChevronRight,
  Award,
  Zap,
  Target,
  Globe,
  GraduationCap,
  CheckCircle2,
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

// Dynamic imports for interactive components (reduces initial bundle)
const WhatsAppCTAButton = dynamic(() => import('./WhatsAppCTAButton'));
const ImageGallery = dynamic(() => import('./ImageGallery'), {
  loading: () => <div className="my-12 h-64 bg-gray-100 rounded-2xl animate-pulse" />,
});
const FAQSection = dynamic(() => import('./FAQSection'), {
  loading: () => <div className="mt-16 pt-12 h-96 bg-gray-50 rounded-2xl animate-pulse" />,
});

// WhatsApp SVG Icon
const WhatsAppIcon = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

// Article data
const articleData = {
  title: 'Physical Care en Chile: instructor experto imparte capacitación en ondas de choque STORZ MEDICAL',
  badge: 'Instructor Internacional',
  description:
    'El MSc. Enmanuel Li Torres, director clínico de Physical Care Fisioterapia, fue invitado a Chile como instructor experto para impartir capacitación en ondas de choque focales y radiales STORZ MEDICAL. Conoce cómo su expertise internacional beneficia a pacientes en Costa Rica.',
  author: 'MSc. Enmanuel Li Torres',
  authorRole: 'Director Clínico y General, Physical Care Fisioterapia',
  readingTime: '8 minutos de lectura',
  publishDate: '2026-12-24',
  publishDateFormatted: '24 de diciembre de 2026',
};

// Gallery images from Chile visit
const galleryImages = [
  {
    src: '/images/emma-personalbrand/chile/chile-1.webp',
    alt: 'MSc. Enmanuel Li Torres durante capacitación en ondas de choque en Chile',
    caption: 'Capacitación avanzada en ondas de choque STORZ MEDICAL',
  },
  {
    src: '/images/emma-personalbrand/chile/chile-2.webp',
    alt: 'Fisioterapeuta costarricense practicando técnicas de ondas de choque focales',
    caption: 'Práctica con equipos de última generación',
  },
];

// Main hero image
const heroImage = galleryImages[0];

// Training topics taught in Chile
const trainingTopics = [
  {
    title: 'Ondas de Choque Focales',
    description: 'Instrucción en protocolos avanzados de dosimetría para tratamiento de tendones profundos y calcificaciones.',
    icon: Target,
  },
  {
    title: 'Ondas de Choque Radiales',
    description: 'Demostración de técnicas de aplicación para fascitis plantar, puntos gatillo y dolor muscular.',
    icon: Zap,
  },
  {
    title: 'Protocolos Combinados',
    description: 'Enseñanza de estrategias de combinación de ondas focales y radiales para resultados óptimos.',
    icon: CheckCircle2,
  },
  {
    title: 'Casos Clínicos Complejos',
    description: 'Capacitación en abordaje de tendinopatías crónicas resistentes a tratamientos convencionales.',
    icon: GraduationCap,
  },
];

// Conditions treated with shockwave
const conditionsTreated = [
  {
    name: 'Fascitis Plantar',
    description: 'Tratamiento de primera línea con tasa de éxito superior al 85%',
  },
  {
    name: 'Tendinitis de Aquiles',
    description: 'Regeneración del tendón y alivio del dolor sin cirugía',
  },
  {
    name: 'Epicondilitis (Codo de tenista)',
    description: 'Recuperación funcional completa sin cirugía',
  },
  {
    name: 'Tendinitis del Manguito Rotador',
    description: 'Tratamiento de calcificaciones y degeneración tendinosa',
  },
  {
    name: 'Síndrome de Estrés Tibial',
    description: 'Recuperación para corredores y atletas',
  },
  {
    name: 'Bursitis Trocantérea',
    description: 'Alivio del dolor de cadera y mejora de la movilidad',
  },
];


// ============================================
// HERO SECTION (Server Component - no animations for faster load)
// ============================================
function HeroSection() {
  return (
    <section className="relative min-h-[70vh] lg:min-h-[80vh] flex items-center overflow-hidden">
      {/* Background - Dark teal gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A2E38] via-[#0E3D4A] to-[#156378]" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 70% 50%, rgba(53, 183, 200, 0.12) 0%, transparent 60%)',
          }}
        />
      </div>

      {/* Static floating elements (CSS only, no JS animation) */}
      <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] lg:w-[450px] lg:h-[450px] rounded-full bg-[#35B7C8]/10 blur-[100px] z-10 animate-pulse" />
      <div className="absolute bottom-[30%] left-[5%] w-[200px] h-[200px] lg:w-[350px] lg:h-[350px] rounded-full bg-[#5EEAD4]/10 blur-[80px] z-10" />

      {/* Content */}
      <div className="relative z-20 w-full max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-12 pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="mb-6">
            <span className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#8DC741]/20 backdrop-blur-md border border-[#8DC741]/30 text-white text-sm font-medium">
              <Zap className="w-4 h-4 text-[#8DC741]" />
              {articleData.badge}
            </span>
          </div>

          {/* Title */}
          <h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.15] tracking-[-0.02em] mb-6"
            style={{ fontFamily: 'var(--font-lora), Georgia, serif' }}
          >
            Fisioterapeuta costarricense{' '}
            <span className="bg-gradient-to-r from-[#8DC741] via-[#A8E063] to-[#8DC741] bg-clip-text text-transparent">
              imparte capacitación
            </span>{' '}
            en ondas de choque en{' '}
            <span className="bg-gradient-to-r from-[#06B8BF] via-[#5EEAD4] to-[#06B8BF] bg-clip-text text-transparent">
              Chile
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-white/80 leading-relaxed mb-8 max-w-3xl">
            {articleData.description}
          </p>

          {/* Meta info */}
          <div className="flex flex-wrap items-center gap-6 text-white/70">
            <div className="flex items-center gap-2">
              <User size={18} className="text-[#5EEAD4]" />
              <span className="font-medium text-white">{articleData.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={18} className="text-[#5EEAD4]" />
              <span>{articleData.readingTime}</span>
            </div>
            <span className="text-white/50">{articleData.publishDateFormatted}</span>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-10" />
    </section>
  );
}

// ============================================
// BREADCRUMB COMPONENT
// ============================================
function Breadcrumb() {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex items-center gap-2 text-sm text-[#64748B]">
        <li>
          <Link href="/" className="hover:text-[#1E88A8] transition-colors">
            Inicio
          </Link>
        </li>
        <ChevronRight size={14} className="text-[#9CA3AF]" />
        <li>
          <Link href="/blog" className="hover:text-[#1E88A8] transition-colors">
            Blog
          </Link>
        </li>
        <ChevronRight size={14} className="text-[#9CA3AF]" />
        <li className="text-[#0E3A4A] font-medium truncate max-w-[200px] sm:max-w-none">
          Instructor en Ondas de Choque en Chile
        </li>
      </ol>
    </nav>
  );
}

// ============================================
// TRAINING TOPICS COMPONENT
// ============================================
function TrainingTopicsSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
      {trainingTopics.map((topic, index) => {
        const Icon = topic.icon;
        return (
          <div
            key={index}
            className="flex items-start gap-4 p-5 bg-white rounded-xl border border-gray-100 hover:border-[#1E88A8]/30 transition-colors"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#1E88A8] to-[#0E3A4A] flex items-center justify-center flex-shrink-0">
              <Icon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h4 className="font-bold text-[#0E3A4A] mb-1">{topic.title}</h4>
              <p className="text-sm text-[#64748B]">{topic.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ============================================
// CONDITIONS TREATED COMPONENT
// ============================================
function ConditionsTreatedSection() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 my-8">
      {conditionsTreated.map((condition, index) => (
        <div
          key={index}
          className="bg-gradient-to-br from-[#F4F7F8] to-white rounded-xl p-5 border border-gray-100"
        >
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-[#8DC741]" />
            <h4 className="font-bold text-[#0E3A4A]">{condition.name}</h4>
          </div>
          <p className="text-sm text-[#64748B]">{condition.description}</p>
        </div>
      ))}
    </div>
  );
}

// ============================================
// ARTICLE CONTENT COMPONENT
// ============================================
function ArticleContent() {
  return (
    <article className="prose prose-lg max-w-none">
      {/* Main hero image */}
      <div className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl mb-12">
        <Image
          src={heroImage.src}
          alt={heroImage.alt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 1024px"
          priority
        />
        <div className="absolute bottom-4 left-4 right-4">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-black/60 backdrop-blur-sm rounded-full text-white text-sm font-medium">
            <Zap className="w-4 h-4" />
            Capacitación avanzada en ondas de choque STORZ MEDICAL
          </span>
        </div>
      </div>

      {/* Key achievement highlight */}
      <div className="bg-gradient-to-r from-[#0E3A4A] to-[#1E88A8] rounded-2xl p-6 sm:p-8 mb-12 text-white">
        <div className="flex items-start gap-4">
          <Award className="w-10 h-10 text-[#8DC741] flex-shrink-0" />
          <div>
            <h2 className="text-xl sm:text-2xl font-bold mb-2 text-white">Instructor Certificado STORZ MEDICAL</h2>
            <p className="text-white/90 m-0">
              El MSc. Enmanuel Li Torres fue invitado a Chile como <strong>instructor experto certificado por STORZ MEDICAL</strong>, la empresa suiza líder mundial en tecnología de ondas de choque. Durante su visita, impartió capacitación avanzada a profesionales de la salud sobre protocolos de ondas de choque focales y radiales.
            </p>
          </div>
        </div>
      </div>

      {/* Introduction - AEO optimized with data-speakable */}
      <section id="introduccion">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#0E3A4A] mb-6">
          De Costa Rica a Chile: compartiendo expertise de clase mundial
        </h2>
        <p className="text-[#64748B] leading-relaxed mb-4 text-lg" data-speakable="true">
          Cuando STORZ MEDICAL, la empresa suiza líder mundial en tecnología de ondas de choque, necesita un instructor experto para capacitar profesionales en Latinoamérica, recurre al MSc. Enmanuel Li Torres. Su dominio de las técnicas de aplicación, conocimiento de dosimetría y experiencia clínica de más de 15 años lo posicionan como referente en la región.
        </p>
        <p className="text-[#64748B] leading-relaxed mb-4">
          En esta ocasión, el director clínico de <Link href="/" className="text-[#1E88A8] hover:underline font-medium">Physical Care Fisioterapia en San José, Costa Rica</Link> fue invitado a Chile para impartir un programa de capacitación avanzada en ondas de choque focales y radiales. Durante su visita, formó a profesionales de la salud chilenos en los protocolos más actualizados, técnicas de aplicación y abordaje de casos clínicos complejos.
        </p>
        <p className="text-[#64748B] leading-relaxed">
          Esta invitación se suma a las capacitaciones que el MSc. Li Torres ha impartido en <Link href="/blog/physical-care-argentina-capacitacion-instituciones-deportivas" className="text-[#1E88A8] hover:underline font-medium">Argentina</Link> (River Plate, San Lorenzo, Comité Olímpico Argentino) y Colombia, consolidando su rol como instructor internacional de STORZ MEDICAL y referente en <Link href="/servicios-especializados" className="text-[#1E88A8] hover:underline font-medium">terapia física especializada</Link>.
        </p>
      </section>

      {/* What are shockwaves section - AEO optimized for voice search */}
      <section className="mt-12" id="que-son-ondas-de-choque">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#0E3A4A] mb-6">
          ¿Qué son las ondas de choque y por qué son tan efectivas?
        </h2>
        <p className="text-[#64748B] leading-relaxed mb-4" data-speakable="true">
          Las ondas de choque son pulsos acústicos de alta energía que, al aplicarse sobre tejidos lesionados, generan múltiples efectos terapéuticos. Este tratamiento no invasivo es altamente efectivo para condiciones como <Link href="/lesiones-y-condiciones" className="text-[#1E88A8] hover:underline">fascitis plantar</Link>, tendinitis y dolor crónico:
        </p>
        <ul className="space-y-3 mb-6">
          <li className="flex items-start gap-3 text-[#64748B]">
            <CheckCircle2 className="w-5 h-5 text-[#8DC741] flex-shrink-0 mt-1" />
            <span><strong className="text-[#0E3A4A]">Regeneración tisular:</strong> Estimulan la producción de colágeno y la formación de nuevos vasos sanguíneos (neovascularización).</span>
          </li>
          <li className="flex items-start gap-3 text-[#64748B]">
            <CheckCircle2 className="w-5 h-5 text-[#8DC741] flex-shrink-0 mt-1" />
            <span><strong className="text-[#0E3A4A]">Alivio del dolor:</strong> Desensibilizan las terminaciones nerviosas y reducen la sustancia P, mediador del dolor.</span>
          </li>
          <li className="flex items-start gap-3 text-[#64748B]">
            <CheckCircle2 className="w-5 h-5 text-[#8DC741] flex-shrink-0 mt-1" />
            <span><strong className="text-[#0E3A4A]">Eliminación de calcificaciones:</strong> Fragmentan los depósitos de calcio en tendones y músculos.</span>
          </li>
          <li className="flex items-start gap-3 text-[#64748B]">
            <CheckCircle2 className="w-5 h-5 text-[#8DC741] flex-shrink-0 mt-1" />
            <span><strong className="text-[#0E3A4A]">Reducción de inflamación:</strong> Modulan la respuesta inflamatoria crónica de los tejidos.</span>
          </li>
        </ul>
        <p className="text-[#64748B] leading-relaxed">
          Existen dos tipos principales de ondas de choque: <strong>focales</strong> (que concentran la energía en un punto específico a mayor profundidad) y <strong>radiales</strong> (que dispersan la energía en un área más amplia y superficial). En <Link href="/tecnologia-de-rehabilitacion" className="text-[#1E88A8] hover:underline font-medium">Physical Care</Link> utilizamos ambas modalidades junto con <Link href="/tecnologia-de-rehabilitacion" className="text-[#1E88A8] hover:underline font-medium">tecnología Magnetolith EMTT</Link> según las necesidades de cada paciente.
        </p>
      </section>

      {/* Training topics section */}
      <section className="mt-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#0E3A4A] mb-6">
          Temas impartidos en la capacitación
        </h2>
        <p className="text-[#64748B] leading-relaxed mb-6">
          El MSc. Enmanuel Li Torres instruyó a los profesionales chilenos en los siguientes temas:
        </p>
        <TrainingTopicsSection />
        <p className="text-[#64748B] leading-relaxed mt-6">
          Además de las sesiones teóricas, el instructor dirigió prácticas intensivas con equipos de última generación, demostrando las técnicas correctas de aplicación para optimizar los resultados clínicos.
        </p>
      </section>

      {/* Gallery - Dynamically loaded client component */}
      <ImageGallery />

      {/* Conditions treated section */}
      <section className="mt-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#0E3A4A] mb-6">
          Condiciones que tratamos con ondas de choque
        </h2>
        <p className="text-[#64748B] leading-relaxed mb-6">
          En Physical Care Fisioterapia tratamos eficazmente una amplia gama de condiciones con ondas de choque:
        </p>
        <ConditionsTreatedSection />
        <p className="text-[#64748B] leading-relaxed mt-6">
          Cada tratamiento se personaliza según la condición específica, la severidad de los síntomas y las características individuales del paciente. La combinación correcta de tipo de onda, intensidad, frecuencia y número de impulsos es clave para obtener los mejores resultados.
        </p>
      </section>

      {/* Expertise section */}
      <section className="mt-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#0E3A4A] mb-6">
          Instructor internacional que beneficia a nuestros pacientes
        </h2>
        <p className="text-[#64748B] leading-relaxed mb-4">
          El MSc. Enmanuel Li Torres ha sido invitado como instructor experto en múltiples países:
        </p>
        <ul className="space-y-3 mb-6">
          <li className="flex items-start gap-3 text-[#64748B]">
            <Globe className="w-5 h-5 text-[#1E88A8] flex-shrink-0 mt-1" />
            <span><strong className="text-[#0E3A4A]">Argentina:</strong> Instructor para River Plate, San Lorenzo y el Comité Olímpico Argentino en tecnologías de rehabilitación.</span>
          </li>
          <li className="flex items-start gap-3 text-[#64748B]">
            <Globe className="w-5 h-5 text-[#1E88A8] flex-shrink-0 mt-1" />
            <span><strong className="text-[#0E3A4A]">Colombia:</strong> Capacitador en protocolos de ondas de choque y Magnetolith EMTT.</span>
          </li>
          <li className="flex items-start gap-3 text-[#64748B]">
            <Globe className="w-5 h-5 text-[#1E88A8] flex-shrink-0 mt-1" />
            <span><strong className="text-[#0E3A4A]">Chile:</strong> Instructor en ondas de choque focales y radiales STORZ MEDICAL.</span>
          </li>
        </ul>

        <div className="bg-gradient-to-r from-[#8DC741]/10 to-[#8DC741]/5 rounded-2xl p-6 border-l-4 border-[#8DC741] my-8">
          <p className="text-[#0E3A4A] font-semibold text-lg m-0">
            En Physical Care Fisioterapia contamos con el único equipo <Link href="/tecnologia-de-rehabilitacion" className="text-[#1E88A8] hover:underline">Magnetolith EMTT</Link> de Costa Rica, además de ondas de choque focales y radiales STORZ MEDICAL. Esta combinación tecnológica, junto con la experiencia internacional de nuestro equipo, nos permite ofrecer tratamientos de vanguardia que antes solo estaban disponibles en centros de alto rendimiento de Europa.
          </p>
        </div>
      </section>

      {/* CTA inline */}
      <section className="mt-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#0E3A4A] mb-6">
          ¿Tienes dolor crónico que no mejora con tratamientos convencionales?
        </h2>
        <p className="text-[#64748B] leading-relaxed mb-6">
          Si sufres de fascitis plantar, tendinitis, epicondilitis u otra condición que no ha respondido a tratamientos tradicionales, las ondas de choque pueden ser la solución. En <Link href="/" className="text-[#1E88A8] hover:underline font-medium">Physical Care Fisioterapia</Link> realizamos una evaluación completa para determinar si eres candidato a este tratamiento y diseñar un protocolo personalizado.
        </p>

        <div className="bg-[#F4F7F8] rounded-2xl p-6 sm:p-8">
          <h3 className="text-xl font-bold text-[#0E3A4A] mb-4">
            Agenda tu evaluación para ondas de choque
          </h3>
          <p className="text-[#64748B] mb-6">
            Conversemos sobre tu condición y determinemos si las ondas de choque son el tratamiento adecuado para ti. La evaluación incluye un análisis completo de tu historial, pruebas funcionales y recomendaciones personalizadas.
          </p>
          <WhatsAppCTAButton
            href="https://wa.me/50687337942?text=Hola!%20Quiero%20consultar%20sobre%20tratamiento%20con%20ondas%20de%20choque.%20Lei%20el%20articulo%20sobre%20la%20capacitacion%20en%20Chile."
            trackingName="chile_article_inline_cta"
          >
            Consultar por WhatsApp
          </WhatsAppCTAButton>
        </div>
      </section>
    </article>
  );
}

// ============================================
// CTA SECTION
// ============================================
function CTASection() {
  return (
    <section className="mt-16 relative py-16 sm:py-20 lg:py-24 rounded-3xl overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0E3A4A] via-[#156378] to-[#1E88A8]" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(141, 199, 65, 0.15) 0%, transparent 70%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 px-6 sm:px-10 lg:px-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#8DC741]/20 rounded-full text-white text-sm font-medium mb-6">
          <Zap className="w-4 h-4 text-[#8DC741]" />
          Recupera tu calidad de vida
        </div>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight mb-4">
          ¿Cansado de vivir con dolor crónico?
        </h2>
        <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-2xl mx-auto">
          Si el dolor en el talón, codo, hombro o cadera te impide hacer lo que amas, podemos ayudarte. Las ondas de choque han devuelto la movilidad y calidad de vida a miles de pacientes que ya habían perdido la esperanza.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <WhatsAppCTAButton
            href="https://wa.me/50687337942?text=Hola!%20Tengo%20dolor%20cr%C3%B3nico%20y%20quiero%20saber%20si%20las%20ondas%20de%20choque%20pueden%20ayudarme."
            trackingName="chile_article_bottom_cta"
          >
            Quiero dejar de sentir dolor
          </WhatsAppCTAButton>
          <Link
            href="/servicios-especializados"
            className="group inline-flex items-center justify-center gap-2.5 h-14 px-8 bg-white/10 backdrop-blur-sm border border-white/20 text-white rounded-full font-semibold text-base transition-all duration-300 hover:-translate-y-1 hover:bg-white/20"
          >
            Ver tratamientos
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ============================================
// MAIN PAGE COMPONENT
// ============================================
export default function ArticlePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />

        {/* Main content area */}
        <section className="py-12 sm:py-16 lg:py-20 bg-white">
          <div className="max-w-[900px] mx-auto px-6 sm:px-8">
            <Breadcrumb />
            <ArticleContent />
            <FAQSection />
            <CTASection />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
