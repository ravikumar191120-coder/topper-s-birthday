import { useCallback, useEffect, useRef, useState } from 'react';
import { Music, Pause, Play } from 'lucide-react';
import { CosmicSkyBackground } from './components/CosmicSkyBackground';
import { StarryConfettiCanvas, type ConfettiHandle } from './components/StarryConfettiCanvas';
import { IntroOverlay } from './components/IntroOverlay';
import { HeroSection } from './components/HeroSection';
import { TulipGardenSection } from './components/TulipGardenSection';
import { TopperRealitySection } from './components/TopperRealitySection';
import { RealPurnimaSection } from './components/RealPurnimaSection';
import { BirthdayCakeSection } from './components/BirthdayCakeSection';
import { PhotoGallerySection, type PhotoMemory } from './components/PhotoGallerySection';
import { MoonCatchGame } from './components/MoonCatchGame';
import { ScratchWishesSection } from './components/ScratchWishesSection';
import {
  MoonEnvelopeSection,
  type BirthdayLetterContent,
} from './components/MoonEnvelopeSection';
import { BirthdayTicketSection } from './components/BirthdayTicketSection';
import { CascadingOutroSection } from './components/CascadingOutroSection';
import { ClosingNoteSection } from './components/ClosingNoteSection';
import { soundEngine } from './utils/audio';

const BACKGROUND_MUSIC_URL = 'https://files.catbox.moe/qwe1yt.mp3';
const MUSIC_VOLUME = 0.35; // Strictly 35% default volume

/* ============================================================================
 * EASY CUSTOMIZATION #1 — PHOTO MEMORY GALLERY
 * Replace any `imageUrl: ''` below with a real photo link (e.g. '/photos/1.jpg'
 * placed inside the `public/photos/` folder, or any direct image URL) and edit
 * the captions however you like!
 * ========================================================================== */
const PHOTOS: PhotoMemory[] = [
  {
    id: 1,
    label: 'Photo 1',
    caption: 'The Topper Era',
    imageUrl: 'https://files.catbox.moe/ral7y5.jpeg',
  },
  {
    id: 2,
    label: 'Photo 2',
    caption: 'Kindest Soul 🤍',
    imageUrl: 'https://files.catbox.moe/etqclq.jpeg',
  },
  {
    id: 3,
    label: 'Photo 3',
    caption: 'Future Dr. Purnima 🩺',
    imageUrl: 'https://files.catbox.moe/rc8ckz.jpeg',
  },
  {
    id: 4,
    label: 'Photo 4',
    caption: '18 & Unstoppable',
    imageUrl: 'https://files.catbox.moe/d9soy9.jpeg',
  },
  {
    id: 5,
    label: 'Photo 5',
    caption: 'Full Moon Magic 🌕✨',
    imageUrl: 'https://files.catbox.moe/sh9vqc.jpeg',
  },
];

/* ============================================================================
 * EASY CUSTOMIZATION #2 — PERSONAL 18TH BIRTHDAY LETTER
 * Customize the greeting, paragraphs, sign-off, and signature below anytime!
 * ========================================================================== */
const BIRTHDAY_LETTER: BirthdayLetterContent = {
  salutation: 'Dear Purnima (aka Topper),',
  paragraphs: [
    'Happy 18th Birthday! Sach mein, jis din tum aayi thi uss din 100% Full Moon (Purnima) tha — aur tum bilkul uss chand ki tarah sabki life mein warmth, sukoon aur positivity le aati ho. You are genuinely one of the kindest and purest people I have ever met.',
    'Hamesha "yaar, kuch nahi padha" bolke effortlessly top kar jaana sirf tumhara superpower hai! Aur mujhe poora bharosa hai ki NEET 2027 tumhara hi hai — white coat aur stethoscope mein Dr. Purnima bilkul unstoppable lagne wali hai. 🩺✨',
    'Tumne bataya tha ki tum har birthday par roti ho... par please, iss baar bilkul mat rona. Aaj sirf smile karna hai kyunki tum 18 ki ho gayi ho aur tum bahut special ho. 🤍',
    'Aur haan, ab jaldi se 18th birthday ki party do, treat pending hai! 🍕🎂',
  ],
  signOff: 'Wishing you the brightest year ahead,',
  signature: '— Somnath',
};

export default function App() {
  const confettiRef = useRef<ConfettiHandle | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [showIntro, setShowIntro] = useState(true);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Smooth passive scroll progress ribbon (GPU scaleX transform)
  useEffect(() => {
    const updateScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  // Set default volume strictly to 35%, loop=true, and attempt autoplay on mount
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = MUSIC_VOLUME;
    audio.loop = true;

    const handlePlay = () => setMusicPlaying(true);
    const handlePause = () => setMusicPlaying(false);

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setMusicPlaying(false);
      });
    }

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
    };
  }, []);

  const handleOpenSurprise = useCallback((originX: number, originY: number) => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = MUSIC_VOLUME;
      audio.loop = true;
      audio.play().catch(() => {});
    }

    soundEngine.haptic(18);
    soundEngine.playCelebrationBurst();
    confettiRef.current?.burst({
      originX,
      originY,
      count: 68,
      emojis: ['✨', '🌕', '🌷', '💖', '🎉'],
    });
    setShowIntro(false);
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    soundEngine.haptic(10);
    if (audio.paused) {
      audio.volume = MUSIC_VOLUME;
      audio.loop = true;
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  };

  const handleCelebrate = useCallback(
    (originX: number, originY: number, count?: number, emojis?: string[]) => {
      confettiRef.current?.burst({ originX, originY, count, emojis });
    },
    []
  );

  const handleFinaleCelebrate = useCallback((originX: number, originY: number) => {
    confettiRef.current?.burst({
      originX,
      originY,
      count: 86,
      emojis: ['💖', '✨', '🌕', '🌷', '🎉', '🤍', '🩺'],
    });
  }, []);

  return (
    <div className="relative min-h-dvh text-[#351431] overflow-x-clip">
      {/* Background Music Element (35% volume, looped) */}
      <audio ref={audioRef} src={BACKGROUND_MUSIC_URL} loop preload="auto" />

      {/* Dreamy 60fps Pastel Pink, Blush Rose & Lavender Sky */}
      <CosmicSkyBackground />

      {/* Unified 60fps Global Touch Petals/Sparkles + Celebratory Confetti Canvas */}
      <StarryConfettiCanvas ref={confettiRef} />

      {/* Magical Crescent-to-Full-Moon Intro Overlay */}
      <IntroOverlay visible={showIntro} onOpenSurprise={handleOpenSurprise} />

      {/* Sleek Minimal Floating Music Play/Pause Toggle (Top-Right Corner) */}
      {!showIntro && (
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={musicPlaying ? 'Pause background music' : 'Play background music'}
          aria-pressed={musicPlaying}
          className="fixed top-2.5 right-3 sm:top-2.5 sm:right-5 z-40 inline-flex items-center justify-center gap-2 min-h-[40px] px-3.5 py-2 rounded-full text-xs font-semibold text-[#5A204C] bg-white/82 backdrop-blur-md border border-[#EAC0D6] hover:bg-white active:scale-[0.96] transition-all cursor-pointer whitespace-nowrap"
          style={{
            boxShadow: musicPlaying
              ? '0 8px 22px -6px rgba(176, 86, 134, 0.35), 0 0 14px rgba(242, 184, 198, 0.55)'
              : '0 6px 18px -6px rgba(145, 72, 114, 0.22)',
          }}
        >
          {musicPlaying ? (
            <span
              aria-hidden="true"
              className="inline-flex items-end gap-[2px] h-3.5 w-3.5 justify-center"
            >
              <span className="animate-eq-bar w-[2.5px] h-3 rounded-full bg-[#B84C82]" />
              <span
                className="animate-eq-bar w-[2.5px] h-3.5 rounded-full bg-[#C87478]"
                style={{ animationDelay: '0.2s' }}
              />
              <span
                className="animate-eq-bar w-[2.5px] h-2.5 rounded-full bg-[#9E356B]"
                style={{ animationDelay: '0.42s' }}
              />
            </span>
          ) : (
            <Music className="w-3.5 h-3.5 text-[#8E5B82]" />
          )}
          <span>{musicPlaying ? 'Playing' : 'Music'}</span>
          {musicPlaying ? (
            <Pause className="w-3.5 h-3.5 text-[#9E356B]" />
          ) : (
            <Play className="w-3.5 h-3.5 text-[#9E356B] fill-[#9E356B]" />
          )}
        </button>
      )}

      {/* Compact Sticky Top Bar with 3px Rose-Gold Scroll Progress Ribbon */}
      <header className="sticky top-0 z-30 h-14 bg-white/55 backdrop-blur-md border-b border-[#EBC7D9]/65">
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-[3px] origin-left bg-gradient-to-r from-[#B84C82] via-[#E29A7E] to-[#A679DC] pointer-events-none"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 pr-28 sm:pr-32 flex items-center justify-between gap-6">
          <a
            href="#hero"
            className="font-display text-base sm:text-lg font-semibold tracking-tight text-[#471940] whitespace-nowrap shrink-0"
          >
            Purnima · 18
          </a>

          <nav
            aria-label="Birthday sections"
            className="hidden md:flex items-center gap-6 text-xs sm:text-sm font-medium text-[#6B3B63]"
          >
            <a
              href="#tulip-garden"
              className="hover:text-[#9E356B] transition-colors whitespace-nowrap shrink-0"
            >
              Tulips
            </a>
            <a
              href="#topper-reality"
              className="hover:text-[#9E356B] transition-colors whitespace-nowrap shrink-0"
            >
              Topper
            </a>
            <a
              href="#birthday-cake"
              className="hover:text-[#9E356B] transition-colors whitespace-nowrap shrink-0"
            >
              Cake
            </a>
            <a
              href="#memories"
              className="hover:text-[#9E356B] transition-colors whitespace-nowrap shrink-0"
            >
              Memories
            </a>
            <a
              href="#moon-game"
              className="hover:text-[#9E356B] transition-colors whitespace-nowrap shrink-0"
            >
              Games
            </a>
            <a
              href="#birthday-letter"
              className="hover:text-[#9E356B] transition-colors whitespace-nowrap shrink-0"
            >
              Letter
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content Flow */}
      <main className="relative z-10">
        <HeroSection onCelebrate={handleCelebrate} />

        <TulipGardenSection onCelebrate={handleCelebrate} />

        <TopperRealitySection onCelebrate={handleCelebrate} />

        <RealPurnimaSection onCelebrate={handleCelebrate} />

        <BirthdayCakeSection onCelebrate={handleCelebrate} />

        <PhotoGallerySection photos={PHOTOS} />

        <MoonCatchGame onCelebrate={handleCelebrate} />

        <ScratchWishesSection onCelebrate={handleCelebrate} />

        <MoonEnvelopeSection letter={BIRTHDAY_LETTER} onCelebrate={handleCelebrate} />

        <BirthdayTicketSection onCelebrate={handleCelebrate} />

        <CascadingOutroSection onFinaleCelebrate={handleFinaleCelebrate} />

        <ClosingNoteSection />
      </main>

      {/* Minimal Glowing Pastel Footer */}
      <footer className="relative z-10 py-10 px-4 text-center border-t border-[#E8C2D6]/65 mt-4 bg-white/35 backdrop-blur-sm">
        <p
          className="text-xs sm:text-sm font-semibold text-[#5C2350]"
          style={{ textShadow: '0 0 18px rgba(255, 255, 255, 0.9)' }}
        >
          Made with ✨ for Purnima&apos;s 18th — 12 Dec 2026
        </p>
      </footer>
    </div>
  );
}
