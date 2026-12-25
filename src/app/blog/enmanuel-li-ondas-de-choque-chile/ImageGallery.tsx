'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight, ExternalLink, Video } from 'lucide-react';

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

// Video data - with cache busting
const videoData = {
  mp4: '/images/emma-personalbrand/chile/chile-video.mp4?v=3',
  webm: '/images/emma-personalbrand/chile/chile-video.webm',
  poster: '/images/emma-personalbrand/chile/chile-1.webp',
  title: 'Capacitación en Ondas de Choque - Chile 2026',
  description: 'Video del MSc. Enmanuel Li Torres durante su capacitación avanzada en ondas de choque en Chile.',
};

// Lightbox Component for images
function Lightbox({
  images,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: {
  images: typeof galleryImages;
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose, onPrev, onNext]);

  const currentItem = images[currentIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
        aria-label="Cerrar galería"
      >
        <X size={24} />
      </button>

      {/* Navigation buttons */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="absolute left-4 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
        aria-label="Anterior"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-4 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
        aria-label="Siguiente"
      >
        <ChevronRight size={24} />
      </button>

      {/* Image container */}
      <div
        className="relative w-[90vw] h-[80vh] max-w-6xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={currentItem.src}
          alt={currentItem.alt}
          fill
          className="object-contain"
          sizes="90vw"
          priority
        />
      </div>

      {/* Caption */}
      <div className="absolute bottom-8 left-0 right-0 text-center">
        <p className="text-white/90 text-lg font-medium mb-2">
          {currentItem.caption}
        </p>
        <p className="text-white/60 text-sm">
          {currentIndex + 1} / {images.length}
        </p>
      </div>
    </div>
  );
}

// Volume Icon Components
const VolumeOffIcon = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <line x1="23" y1="9" x2="17" y2="15" />
    <line x1="17" y1="9" x2="23" y2="15" />
  </svg>
);

const VolumeOnIcon = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
  </svg>
);

// Video Player Component - simple with native controls
function VideoPlayer() {
  return (
    <div className="my-12">
      <div className="flex items-center gap-2 mb-4">
        <Video className="w-6 h-6 text-[#1E88A8]" />
        <h3 className="text-2xl font-bold text-[#0E3A4A]">
          Video: capacitación en Chile
        </h3>
      </div>

      <div className="flex justify-center">
        <div className="relative rounded-2xl overflow-hidden shadow-xl bg-black w-full max-w-[360px]">
          {/* Video element - vertical format 3:4, with native controls */}
          <video
            poster={videoData.poster}
            className="w-full aspect-[3/4] object-cover bg-black"
            playsInline
            controls
            preload="auto"
          >
            <source src={videoData.mp4} type="video/mp4" />
          </video>
        </div>
      </div>

      {/* Video description */}
      <div className="mt-3 px-1 text-center">
        <p className="text-[#0E3A4A] font-medium">
          {videoData.title}
        </p>
        <p className="text-[#64748B] text-sm mt-1">
          {videoData.description}
        </p>
      </div>
    </div>
  );
}

export default function ImageGallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openLightbox = useCallback((index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
  }, []);

  const goToPrev = useCallback(() => {
    setCurrentImageIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  }, []);

  const goToNext = useCallback(() => {
    setCurrentImageIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
  }, []);

  // Skip the first image (hero) in the gallery grid
  const galleryImagesWithoutHero = galleryImages.slice(1);

  return (
    <>

      {/* Image Gallery Section */}
      {galleryImagesWithoutHero.length > 0 && (
        <div className="my-12">
          <h3 className="text-2xl font-bold text-[#0E3A4A] mb-6">
            Galería: capacitación en Chile
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {galleryImagesWithoutHero.map((item, index) => (
              <button
                key={index}
                onClick={() => openLightbox(index + 1)}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                    <ExternalLink className="w-5 h-5 text-[#0E3A4A]" />
                  </div>
                </div>
                {/* Caption */}
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent">
                  <p className="text-white text-sm font-medium">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Lightbox */}
      {lightboxOpen && (
        <Lightbox
          images={galleryImages}
          currentIndex={currentImageIndex}
          onClose={closeLightbox}
          onPrev={goToPrev}
          onNext={goToNext}
        />
      )}
    </>
  );
}
