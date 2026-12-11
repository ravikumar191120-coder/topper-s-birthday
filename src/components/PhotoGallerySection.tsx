import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Maximize2, Moon, X } from 'lucide-react';
import { soundEngine } from '../utils/audio';

export interface PhotoMemory {
  id: number;
  label: string;
  caption: string;
  imageUrl: string;
}

interface PhotoGallerySectionProps {
  photos: PhotoMemory[];
}

const ROTATIONS = [
  '-rotate-1',
  'rotate-1',
  '-rotate-[0.8deg]',
  'rotate-[1.1deg]',
  '-rotate-[0.6deg]',
];

function PolaroidFrame({
  photo,
  index,
  onSelect,
}: {
  photo: PhotoMemory;
  index: number;
  onSelect: (p: PhotoMemory) => void;
}) {
  const [imgError, setImgError] = useState(false);
  const hasRealImage = Boolean(photo.imageUrl.trim()) && !imgError;

  return (
    <button
      type="button"
      onClick={() => {
        soundEngine.haptic(8);
        onSelect(photo);
      }}
      className={`group snap-center shrink-0 w-[80vw] max-w-[300px] sm:w-[calc(50%-12px)] sm:max-w-[320px] lg:w-[calc(33.333%-18px)] lg:max-w-[330px] bg-white/95 text-[#351431] rounded-2xl p-3 pb-5 border border-white shadow-[0_20px_38px_-14px_rgba(145,74,116,0.22),0_0_0_1px_rgba(240,192,214,0.45)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:rotate-0 hover:-translate-y-1.5 active:scale-[0.98] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E356B] ${ROTATIONS[index % ROTATIONS.length]}`}
    >
      {/* Full-View Uncropped Photo Well (object-contain over dreamy blurred self-backdrop) */}
      <div className="relative aspect-[4/4.6] w-full rounded-xl overflow-hidden bg-[#FDF0F6] flex items-center justify-center">
        {hasRealImage ? (
          <>
            {/* Soft dreamy blurred color backdrop so zero harsh letterbox bars ever appear */}
            <img
              src={photo.imageUrl}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-35 pointer-events-none select-none"
            />
            {/* Crisp, 100% Full Uncropped Photo */}
            <img
              src={photo.imageUrl}
              alt={photo.caption}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="relative z-10 w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
            />
            {/* Subtle Tap-to-Expand Hint */}
            <span
              aria-hidden="true"
              className="absolute top-2.5 right-2.5 z-20 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm border border-[#EBC5DA] flex items-center justify-center text-[#7A3562] opacity-80 group-hover:opacity-100 transition-opacity shadow-xs"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </span>
          </>
        ) : (
          <div
            className="w-full h-full flex flex-col items-center justify-center p-5 text-center relative"
            style={{
              background:
                'linear-gradient(145deg, #FFF0F5 0%, #FBE0EC 52%, #EAE0FA 100%)',
            }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-3 rounded-lg border border-dashed border-[#D8A1BC]/65 pointer-events-none"
            />
            <div className="relative flex items-center justify-center w-14 h-14 rounded-2xl bg-white/85 border border-[#EBC0D4] shadow-sm mb-3">
              <Moon className="w-6 h-6 text-[#C67B59]" />
              <Camera className="w-3.5 h-3.5 text-[#9E356B] absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 box-content border border-[#EBC0D4]" />
            </div>
            <span className="text-sm font-semibold text-[#471D40]">
              {photo.label}
            </span>
            <span className="mt-1 text-[11px] text-[#835076]">
              Ready for your favorite photo
            </span>
          </div>
        )}
      </div>

      {/* Polaroid Caption */}
      <div className="pt-3.5 px-1 flex items-center justify-between gap-2">
        <p className="font-display text-base sm:text-[17px] font-medium text-[#351431] truncate">
          {photo.caption}
        </p>
        <span className="text-[11px] font-medium text-[#A17194] tabular-nums shrink-0">
          0{index + 1}
        </span>
      </div>
    </button>
  );
}

export function PhotoGallerySection({ photos }: PhotoGallerySectionProps) {
  const [activeDot, setActiveDot] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoMemory | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!selectedPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPhoto]);

  const handleScroll = () => {
    const el = railRef.current;
    if (!el) return;
    const cardWidth = el.scrollWidth / photos.length;
    if (cardWidth > 0) {
      const idx = Math.round(el.scrollLeft / cardWidth);
      setActiveDot(Math.max(0, Math.min(photos.length - 1, idx)));
    }
  };

  const scrollToCard = (idx: number) => {
    const el = railRef.current;
    if (!el) return;
    const child = el.children[idx] as HTMLElement | undefined;
    if (child) {
      child.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      setActiveDot(idx);
    }
  };

  return (
    <section
      id="memories"
      className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="text-center mb-8 sm:mb-11"
        >
          <p className="text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#9A4876] mb-2">
            Pearl Polaroid Wall
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#351431] text-balance">
            Chapters Worth Framing
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#66365E] max-w-lg mx-auto">
            {photos.length} Polaroids celebrating who you are today — tap any photo to view it full screen.
          </p>
        </motion.div>

        {/* Mobile: swipeable snap rail | Tablet & Desktop: centered balanced 3+2 Polaroid showcase */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          ref={railRef}
          onScroll={handleScroll}
          className="no-scrollbar flex sm:flex-wrap sm:justify-center gap-5 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory py-3 px-4 -mx-4 sm:mx-0 sm:px-0"
        >
          {photos.map((photo, index) => (
            <PolaroidFrame
              key={photo.id}
              photo={photo}
              index={index}
              onSelect={setSelectedPhoto}
            />
          ))}
        </motion.div>

        {/* Mobile Carousel Dots */}
        <div className="flex sm:hidden items-center justify-center gap-2 mt-4">
          {photos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => scrollToCard(idx)}
              aria-label={`View ${photo.caption}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeDot === idx ? 'w-7 bg-[#9E356B]' : 'w-2 bg-[#C894B4]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Full-View Uncropped Polaroid Lightbox Preview */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-[#351431]/55 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.caption}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-white text-[#351431] rounded-3xl p-4 pb-6 shadow-2xl border border-[#F2CADE]"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close photo preview"
                className="absolute -top-3 -right-3 z-20 w-11 h-11 rounded-full bg-[#351431] text-white border border-white/40 flex items-center justify-center shadow-lg hover:bg-[#4F1F49] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative w-full max-h-[70dvh] rounded-2xl overflow-hidden bg-[#FDF0F6] flex items-center justify-center">
                {selectedPhoto.imageUrl.trim() ? (
                  <>
                    <img
                      src={selectedPhoto.imageUrl}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-35 pointer-events-none"
                    />
                    <img
                      src={selectedPhoto.imageUrl}
                      alt={selectedPhoto.caption}
                      referrerPolicy="no-referrer"
                      className="relative z-10 max-h-[70dvh] w-auto max-w-full object-contain"
                    />
                  </>
                ) : (
                  <div
                    className="w-full aspect-square flex flex-col items-center justify-center p-6 text-center"
                    style={{
                      background:
                        'linear-gradient(145deg, #FFF0F5 0%, #FBE0EC 52%, #EAE0FA 100%)',
                    }}
                  >
                    <Moon className="w-10 h-10 text-[#C67B59] mb-3" />
                    <p className="text-base font-semibold text-[#351431]">{selectedPhoto.label}</p>
                  </div>
                )}
              </div>

              <div className="pt-4 px-1 flex items-center justify-between">
                <p className="font-display text-xl font-semibold text-[#351431]">
                  {selectedPhoto.caption}
                </p>
                <span className="text-xs text-[#8C5B82]">12 Dec 2026</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
