import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export function ClosingNoteSection() {
  return (
    <section
      id="closing-note"
      className="relative pt-2 pb-14 sm:pb-20 px-4 sm:px-6 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-2xl mx-auto"
      >
        <div className="pastel-glass rounded-3xl px-6 py-7 sm:px-9 sm:py-9 text-center relative overflow-hidden">
          <div className="w-11 h-11 rounded-2xl bg-[#FDE7F0] border border-[#EBBCD2] flex items-center justify-center mx-auto mb-4 shadow-xs">
            <Heart className="w-5 h-5 text-[#B44678] fill-[#B44678]/20" />
          </div>

          <p className="font-display text-lg sm:text-xl text-[#351431] leading-relaxed text-balance">
            Hope so tumko yeh chhota sa surprise acha laga ho! Once again, a very Happy 18th Birthday, Purnima! 🎂✨ Bas iss baar bilkul mat rona, sirf smile karna. Aur haan, party de dena warna aadha kattis ho jayenge! 😤🍕
          </p>
        </div>
      </motion.div>
    </section>
  );
}
