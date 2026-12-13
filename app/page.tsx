import Link from "next/link";
import { ArrowRight, Heart, Sparkles, ShieldCheck, Users } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16 px-6">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-emerald-950/75 to-slate-950" />
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-teal-400/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
          <div className="mb-6 rounded-full shadow-2xl overflow-hidden">
            <img
              src="/images/logo.jpg"
              alt="Logo Wellness Community"
              className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover bg-white"
            />
          </div>

          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold tracking-widest uppercase mb-6 backdrop-blur-sm">
            <Sparkles size={14} />
            Safe Space • Mental Health Community
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6">
            Ruang Aman untuk{" "}
            <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-400 bg-clip-text text-transparent">
              Pikiran yang Tenang
            </span>{" "}
            & Jiwa yang Sehat.
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed mb-10">
            Wellness Community hadir sebagai wadah edukasi, peer support, dan
            kolaborasi untuk membantu kamu merawat kesehatan mental, mengelola
            stres, dan bertumbuh bersama tanpa penghakiman.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold transition shadow-lg shadow-emerald-500/25"
            >
              Gabung Komunitas
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/programs"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 backdrop-blur-md text-white font-medium transition"
            >
              Lihat Program Kami
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold mb-3">Kenapa Wellness Community?</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Kami percaya kesehatan mental sama pentingnya dengan kesehatan fisik.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-7 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-400/40 transition">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center mb-5">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Safe & Supportive Space</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Ruang bercerita yang hangat, empatik, dan bebas stigma untuk saling
              mendengarkan dan menguatkan.
            </p>
          </div>

          <div className="p-7 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-400/40 transition">
            <div className="w-12 h-12 rounded-xl bg-teal-500/15 text-teal-400 flex items-center justify-center mb-5">
              <Heart size={24} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Mindfulness & Self-Care</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Sesi rutin journaling, manajemen stres, dan kebiasaan sehat untuk
              menjaga keseimbangan emosi sehari-hari.
            </p>
          </div>

          <div className="p-7 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-400/40 transition">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center mb-5">
              <Users size={24} />
            </div>
            <h3 className="text-xl font-semibold mb-2">Edukasi & Kolaborasi</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Diskusi interaktif dan kampanye kesadaran kesehatan mental bersama
              praktisi serta sesama anggota komunitas.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
