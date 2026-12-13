import {
  HeartPulse,
  Eye,
  Handshake,
  Globe,
  Sprout,
  Check,
} from "lucide-react";

const coreValues = [
  {
    title: "Wellness",
    subtitle: "Kesejahteraan",
    desc: "Membangun kebiasaan hidup seimbang dan menjaga kesejahteraan dalam berbagai aspek kehidupan, baik mental, fisik, maupun sosial.",
    icon: HeartPulse,
  },
  {
    title: "Awareness",
    subtitle: "Kesadaran",
    desc: "Mengenali diri, memahami kebutuhan, serta menyadari kondisi dan lingkungan sekitar.",
    icon: Eye,
  },
  {
    title: "Empathy",
    subtitle: "Kepedulian",
    desc: "Menumbuhkan empati, kepedulian, dan sikap saling mendukung terhadap sesama.",
    icon: Handshake,
  },
  {
    title: "Inclusivity",
    subtitle: "Inklusivitas",
    desc: "Menghargai keberagaman, menghormati perbedaan, dan menciptakan ruang yang aman serta setara bagi setiap individu.",
    icon: Globe,
  },
  {
    title: "Growth & Impact",
    subtitle: "Bertumbuh & Berdampak",
    desc: "Terus mengembangkan potensi diri dan berkontribusi untuk menciptakan kebermanfaatan bagi lingkungan dan Masyarakat.",
    icon: Sprout,
  },
];

const missions = [
  "Meningkatkan kesadaran mahasiswa terhadap kesehatan mental dan sosial.",
  "Menjadi wadah partisipasi mahasiswa dalam program kesejahteraan kampus.",
  "Mengembangkan mahasiswa sebagai agen promosi kesejahteraan.",
  "Mendukung layanan kesejahteraan mahasiswa universitas.",
];

const coreTeam = [
  { initial: "MDA", name: "Mada", role: "Ketua Umum", photo: "/logo.png" },
  { initial: "FHN", name: "Farhan", role: "Wakil Ketua Umum", photo: "/logo.png" },
  { initial: "RTY", name: "Reitaya", role: "Sekretaris Umum", photo: "/logo.png" },
  { initial: "LKY", name: "Lucky", role: "Sekretaris 1", photo: "/logo.png" },
  { initial: "ACW", name: "Aciw", role: "Bendahara Umum", photo: "/logo.png" },
];

export default function AboutPage() {
  return (
    <main className="relative min-h-screen bg-[#071A14] text-[#F1F6F3] pt-32 pb-28 px-6 overflow-hidden selection:bg-emerald-300 selection:text-[#071A14]">
      {/* Nuansa cahaya hijau lembut biar gak datar */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[46rem] h-[28rem] rounded-full bg-[#134232]/40 blur-3xl" />

      <div className="relative max-w-5xl mx-auto space-y-24">
        {/* 1. Intro Hangat */}
        <section className="space-y-6 max-w-3xl">
          <p className="text-sm font-medium text-emerald-300/90">
            Tentang Wellness Community — Telkom University
          </p>

          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.2] text-white">
            Ruang aman untuk jeda,{" "}
            <span className="text-emerald-300">merawat diri</span>, dan
            bertumbuh bareng di kampus.
          </h1>

          <p className="text-[#B8CEC2] text-base sm:text-lg leading-relaxed">
            Wellness Community hadir sebagai ruang kolaboratif bagi mahasiswa
            Telkom University untuk saling menjaga kesehatan mental, membangun
            kebiasaan positif, dan berjalan bersama lewat semangat{" "}
            <span className="text-emerald-300 font-semibold">
              #HealAndGrowTogether
            </span>
            .
          </p>
        </section>

        {/* 2. Visi & Misi */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Visi */}
          <div className="lg:col-span-5 bg-[#0F2E23] border border-[#1E4A3A] rounded-3xl p-8 sm:p-9 flex flex-col justify-between">
            <div className="space-y-4">
              <h2 className="text-sm font-semibold text-emerald-300">
                Visi Kami
              </h2>
              <p className="text-xl sm:text-2xl font-medium leading-snug text-white">
                Menjadi unit kegiatan mahasiswa yang berperan aktif dalam
                mewujudkan lingkungan Telkom University yang{" "}
                <span className="text-emerald-300">
                  sehat, peduli, dan berkelanjutan
                </span>{" "}
                melalui penguatan kesejahteraan mental dan sosial mahasiswa.
              </p>
            </div>

            <p className="mt-8 pt-5 border-t border-white/10 text-xs font-medium text-[#96B5A5]">
              #HealAndGrowTogether
            </p>
          </div>

          {/* Misi */}
          <div className="lg:col-span-7 bg-[#0B231B] border border-[#183C2F] rounded-3xl p-8 sm:p-9">
            <h2 className="text-sm font-semibold text-emerald-300 mb-6">
              Misi yang Kami Jalankan
            </h2>
            <ul className="space-y-4">
              {missions.map((mission, idx) => (
                <li key={idx} className="flex items-start gap-3.5">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-emerald-400/15 text-emerald-300 flex items-center justify-center mt-0.5">
                    <Check size={14} strokeWidth={2.5} />
                  </span>
                  <span className="text-[#D4E3DB] text-base leading-relaxed">
                    {mission}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. 5 Pilar Culture Wellcomm (Sticky Kiri-Kanan) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-4">
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start space-y-3">
            <p className="text-sm font-medium text-emerald-300/90">
              Core Values
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              5 Pilar Culture Wellcomm
            </h2>
            <p className="text-[#9AB5A7] text-sm leading-relaxed">
              Nilai-nilai sederhana yang jadi pegangan kami di setiap kegiatan,
              obrolan, dan ruang kolaborasi sehari-hari.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-4">
            {coreValues.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#0B231B]/90 rounded-2xl p-6 border border-[#183C2F] hover:border-emerald-400/35 transition-colors flex flex-col sm:flex-row items-start gap-5"
                >
                  <div className="shrink-0 w-12 h-12 rounded-2xl bg-[#13382B] text-emerald-300 flex items-center justify-center">
                    <IconComponent size={22} strokeWidth={1.8} />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h3 className="text-lg font-semibold text-white">
                        {item.title}
                      </h3>
                      <span className="text-xs font-medium text-[#8BA899]">
                        — {item.subtitle}
                      </span>
                    </div>
                    <p className="text-[#B8CEC2] text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. Core Team */}
        <section className="pt-4">
          <div className="mb-8 space-y-1.5">
            <p className="text-sm font-medium text-emerald-300/90">
              Pengurus Inti
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Core Team
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {coreTeam.map((member, idx) => {
              const isLogo = !member.photo || member.photo === "/logo.png";
              return (
                <div
                  key={idx}
                  className="bg-[#0B231B] rounded-2xl p-4 border border-[#183C2F] hover:border-emerald-400/35 transition-colors text-center flex flex-col items-center"
                >
                  <div className="w-full aspect-square rounded-xl overflow-hidden bg-[#113126] mb-3.5 flex items-center justify-center">
                    <img
                      src={member.photo || "/logo.png"}
                      alt={member.name}
                      loading="lazy"
                      className={
                        isLogo
                          ? "w-2/3 h-2/3 object-contain opacity-90"
                          : "w-full h-full object-cover object-top"
                      }
                    />
                  </div>
                  <h3 className="font-semibold text-white text-base leading-tight">
                    {member.name}
                  </h3>
                  <p className="text-xs text-emerald-300/85 mt-1">
                    {member.role}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}