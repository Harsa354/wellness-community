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
    accent: "bg-[#E6EFE9] text-[#1F4533]",
  },
  {
    title: "Awareness",
    subtitle: "Kesadaran",
    desc: "Mengenali diri, memahami kebutuhan, serta menyadari kondisi dan lingkungan sekitar.",
    icon: Eye,
    accent: "bg-[#F3E9DC] text-[#7A4E24]",
  },
  {
    title: "Empathy",
    subtitle: "Kepedulian",
    desc: "Menumbuhkan empati, kepedulian, dan sikap saling mendukung terhadap sesama.",
    icon: Handshake,
    accent: "bg-[#EFE6EB] text-[#6B3551]",
  },
  {
    title: "Inclusivity",
    subtitle: "Inklusivitas",
    desc: "Menghargai keberagaman, menghormati perbedaan, dan menciptakan ruang yang aman serta setara bagi setiap individu.",
    icon: Globe,
    accent: "bg-[#E5EDF2] text-[#284B63]",
  },
  {
    title: "Growth & Impact",
    subtitle: "Bertumbuh & Berdampak",
    desc: "Terus mengembangkan potensi diri dan berkontribusi untuk menciptakan kebermanfaatan bagi lingkungan dan Masyarakat.",
    icon: Sprout,
    accent: "bg-[#E9EFE4] text-[#2F5233]",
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
    <main className="min-h-screen bg-[#FAF8F4] text-[#2C2A27] pt-32 pb-28 px-6 selection:bg-[#1F4533] selection:text-[#FAF8F4]">
      <div className="max-w-5xl mx-auto space-y-24">
        {/* 1. Intro Hangat */}
        <section className="space-y-6 max-w-3xl">
          <p className="text-sm font-medium text-[#2D5A43]">
            Tentang Wellness Community — Telkom University
          </p>

          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.2] text-[#1E1D1B]">
            Ruang aman untuk jeda, merawat diri, dan bertumbuh bareng di kampus.
          </h1>

          <p className="text-[#5C5750] text-base sm:text-lg leading-relaxed">
            Wellness Community hadir sebagai ruang kolaboratif bagi mahasiswa
            Telkom University untuk saling menjaga kesehatan mental, membangun
            kebiasaan positif, dan berjalan bersama lewat semangat{" "}
            <span className="text-[#1F4533] font-semibold">
              #HealAndGrowTogether
            </span>
            .
          </p>
        </section>

        {/* 2. Visi & Misi (Ringan & Adem) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Visi */}
          <div className="lg:col-span-5 bg-[#E6EFE9] rounded-3xl p-8 sm:p-9 flex flex-col justify-between">
            <div className="space-y-4">
              <h2 className="text-sm font-semibold text-[#1F4533]">
                Visi Kami
              </h2>
              <p className="text-xl sm:text-2xl font-medium leading-snug text-[#183326]">
                Menjadi unit kegiatan mahasiswa yang berperan aktif dalam
                mewujudkan lingkungan Telkom University yang sehat, peduli, dan
                berkelanjutan melalui penguatan kesejahteraan mental dan sosial
                mahasiswa.
              </p>
            </div>

            <p className="mt-8 pt-5 border-t border-[#1F4533]/10 text-xs font-medium text-[#2D5A43]">
              #HealAndGrowTogether
            </p>
          </div>

          {/* Misi */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-9 border border-[#EAE4DA]">
            <h2 className="text-sm font-semibold text-[#2D5A43] mb-6">
              Misi yang Kami Jalankan
            </h2>
            <ul className="space-y-4">
              {missions.map((mission, idx) => (
                <li key={idx} className="flex items-start gap-3.5">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-[#E6EFE9] text-[#1F4533] flex items-center justify-center mt-0.5">
                    <Check size={14} strokeWidth={2.5} />
                  </span>
                  <span className="text-[#45413B] text-base leading-relaxed">
                    {mission}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. 5 Pilar Culture Wellcomm (Layout Sticky Kiri-Kanan, Rapi Tanpa Bolong) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-4">
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start space-y-3">
            <p className="text-sm font-medium text-[#2D5A43]">Core Values</p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1E1D1B]">
              5 Pilar Culture Wellcomm
            </h2>
            <p className="text-[#666058] text-sm leading-relaxed">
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
                  className="bg-white rounded-2xl p-6 border border-[#EAE4DA] hover:border-[#2D5A43]/30 transition-colors flex flex-col sm:flex-row items-start gap-5"
                >
                  <div
                    className={`shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center ${item.accent}`}
                  >
                    <IconComponent size={22} strokeWidth={1.8} />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h3 className="text-lg font-semibold text-[#1E1D1B]">
                        {item.title}
                      </h3>
                      <span className="text-xs font-medium text-[#7A736A]">
                        — {item.subtitle}
                      </span>
                    </div>
                    <p className="text-[#5C5750] text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. Core Team (Ramah & Rapi) */}
        <section className="pt-4">
          <div className="mb-8 space-y-1.5">
            <p className="text-sm font-medium text-[#2D5A43]">Pengurus Inti</p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1E1D1B]">
              Core Team
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {coreTeam.map((member, idx) => {
              const isLogo = !member.photo || member.photo === "/logo.png";
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-4 border border-[#EAE4DA] hover:border-[#2D5A43]/30 transition-colors text-center flex flex-col items-center"
                >
                  <div className="w-full aspect-square rounded-xl overflow-hidden bg-[#F4EFE6] mb-3.5 flex items-center justify-center">
                    <img
                      src={member.photo || "/logo.png"}
                      alt={member.name}
                      loading="lazy"
                      className={
                        isLogo
                          ? "w-2/3 h-2/3 object-contain opacity-85"
                          : "w-full h-full object-cover object-top"
                      }
                    />
                  </div>
                  <h3 className="font-semibold text-[#1E1D1B] text-base leading-tight">
                    {member.name}
                  </h3>
                  <p className="text-xs text-[#6B655D] mt-1">{member.role}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}