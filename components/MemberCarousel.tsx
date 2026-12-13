"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Member = {
  name: string;
  role: string;
  initial: string;
  photo?: string;
};

export default function MemberCarousel({ members }: { members: Member[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const CARD_STEP = 256; // lebar card (240px) + jarak gap (16px)

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % members.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + members.length) % members.length);
  };

  // Auto-slide tiap 3 detik
  useEffect(() => {
    if (members.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % members.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [members.length]);

  // Geser manual (Swipe) di HP
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;

    if (diff > 40) {
      handleNext();
    } else if (diff < -40) {
      handlePrev();
    }
    touchStartX.current = null;
  };

  return (
    <div className="relative">
      {/* Tombol Kiri */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Sebelumnya"
        className="absolute left-2 top-1/2 -translate-y-1/2 z-30 cursor-pointer w-10 h-10 rounded-full bg-slate-950/90 hover:bg-emerald-500 active:scale-95 border border-slate-700 text-white flex items-center justify-center shadow-lg transition"
      >
        <ChevronLeft size={20} />
      </button>

      {/* Area Carousel */}
      <div
        className="overflow-hidden py-2 px-1"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex gap-4 transition-transform duration-500 ease-out"
          style={{
            transform: `translateX(-${activeIndex * CARD_STEP}px)`,
          }}
        >
          {members.map((m, idx) => (
            <div
              key={idx}
              className={`relative shrink-0 w-[240px] h-[320px] rounded-2xl overflow-hidden bg-slate-900 border transition select-none ${
                activeIndex === idx
                  ? "border-emerald-500/80 shadow-lg shadow-emerald-950/50"
                  : "border-slate-800 opacity-80"
              }`}
            >
              {/* Jika ada foto asli pakai full portrait, jika belum pakai logo Wellness */}
              <img
                src={m.photo || "/logo.png"}
                alt={m.name}
                loading="lazy"
                className={
                  m.photo
                    ? "w-full h-full object-cover object-top"
                    : "w-full h-full object-contain p-10 pb-20"
                }
              />

              {/* Gradasi gelap di bawah agar teks jelas */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-5 text-left">
                <h3 className="font-bold text-white text-base leading-tight">
                  {m.name}
                </h3>
                <p className="text-xs text-emerald-400 font-medium mt-1">
                  {m.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tombol Kanan */}
      <button
        type="button"
        onClick={handleNext}
        aria-label="Berikutnya"
        className="absolute right-2 top-1/2 -translate-y-1/2 z-30 cursor-pointer w-10 h-10 rounded-full bg-slate-950/90 hover:bg-emerald-500 active:scale-95 border border-slate-700 text-white flex items-center justify-center shadow-lg transition"
      >
        <ChevronRight size={20} />
      </button>

      {/* Titik Indikator Bawah */}
      <div className="flex justify-center gap-2 mt-4">
        {members.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Slide ${idx + 1}`}
            className={`h-2 rounded-full cursor-pointer transition-all ${
              activeIndex === idx
                ? "w-6 bg-emerald-400"
                : "w-2 bg-slate-700 hover:bg-slate-500"
            }`}
          />
        ))}
      </div>
    </div>
  );
}