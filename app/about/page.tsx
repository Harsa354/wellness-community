import {
  HeartPulse,
  Eye,
  Handshake,
  Globe,
  Sprout,
} from "lucide-react";

const coreValues = [
  {
    num: "01",
    title: "Wellness",
    subtitle: "Kesejahteraan",
    desc: "Membangun kebiasaan hidup seimbang dan menjaga kesejahteraan dalam berbagai aspek kehidupan, baik mental, fisik, maupun sosial.",
    icon: HeartPulse,
    bg: "bg-white",
  },
  {
    num: "02",
    title: "Awareness",
    subtitle: "Kesadaran",
    desc: "Mengenali diri, memahami kebutuhan, serta menyadari kondisi dan lingkungan sekitar.",
    icon: Eye,
    bg: "bg-[#E8EFEA]/70",
  },
  {
    num: "03",
    title: "Empathy",
    subtitle: "Kepedulian",
    desc: "Menumbuhkan empati, kepedulian, dan sikap saling mendukung terhadap sesama.",
    icon: Handshake,
    bg: "bg-[#F3ECE1]/80",
  },
  {
    num: "04",
    title: "Inclusivity",
    subtitle: "Inklusivitas",
    desc: "Menghargai keberagaman, menghormati perbedaan, dan menciptakan ruang yang aman serta setara bagi setiap individu.",
    icon: Globe,
    bg: "bg-[#F3ECE1]/80",
  },
  {
    num: "05",
    title: "Growth & Impact",
    subtitle: "Bertumbuh & Berdampak",
    desc: "Terus mengembangkan potensi diri dan berkontribusi untuk menciptakan kebermanfaatan bagi lingkungan dan Masyarakat.",
    icon: Sprout,
    bg: "bg-white",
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
    <main className="min-h-screen bg-[#FAF7F2] text-stone-800 pt-32 pb-28 px-6 selection:bg-[#1B3B2B] selection:text-[#FAF7F2]">
      <div className="max-w-6xl mx-auto space-y-28">
        {/* Header / Intro - Editorial & Hangat */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-stone-200/90 pb-14">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-stone-200/80 text-xs font-medium text-[#2D5A43]">
              <span className="w-2 h-2 rounded-full bg-[#2D5A43]" />
              <span>Tentang Wellness Community</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.12] text-stone-900">
              Ruang aman untuk jeda,{" "}
              <span className="italic font-serif font-normal text-[#1B3B2B]">
                pulih
              </span>
              , dan bertumbuh bersama.
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pl-6">
            <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
              Wellness Community adalah ruang aman dan kolaboratif di Telkom
              University untuk merawat kesehatan mental, membangun kebiasaan
              positif, dan bertumbuh bersama melalui semangat{" "}
              <span className="text-[#1B3B2B] font-semibold">
                #HealAndGrowTogether
              </span>
              .
            </p>
          </div>
        </section>

        {/* Core Values - 5 Pilar Culture Wellcomm */}
        <section>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#2D5A43] mb-2">
                Core Values
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-stone-900">
                5 Pilar Culture Wellcomm
              </h2>
            </div>
            <p className="text-sm text-stone-500 max-w-sm leading-relaxed">
              Nilai-nilai yang kami jaga dalam setiap kegiatan, obrolan, dan
              ruang kolaborasi sehari-hari.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.title}
                  className={`${item.bg} p-7 rounded-3xl border border-stone-200/80 hover:border-[#1B3B2B]/40 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-11 h-11 rounded-2xl bg-white border border-stone-200/70 text-[#1B3B2B] flex items-center justify-center">
                        <IconComponent size={20} strokeWidth={1.8} />
                      </div>
                      <span className="text-xs font-mono text-stone-400">
                        {item.num}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold text-stone-900">
                      {item.title}
                    </h3>
                    <p className="text-xs font-medium text-[#2D5A43] mt-0.5 mb-3">
                      {item.subtitle}
                    </p>
                    <p className="text-stone-600 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Vision & Mission - Split Card Hangat */}
        <section className="bg-[#1B3B2B] text-[#FAF7F2] rounded-[2rem] p-8 sm:p-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Vision */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-emerald-300/80 mb-4">
                Visi Kami
              </p>
              <blockquote className="text-2xl sm:text-[1.65rem] font-medium leading-snug text-white">
                Menjadi unit kegiatan mahasiswa yang berperan aktif dalam
                mewujudkan lingkungan Telkom University yang{" "}
                <span className="italic font-serif font-normal text-emerald-200">
                  sehat, peduli, dan berkelanjutan
                </span>{" "}
                melalui penguatan kesejahteraan mental dan sosial mahasiswa.
              </blockquote>
            </div>

            <div className="mt-10 pt-5 border-t border-white/15 flex items-center justify-between text-xs text-stone-300/80">
              <span>Telkom University</span>
              <span className="text-emerald-200 font-medium">
                #HealAndGrowTogether
              </span>
            </div>
          </div>

          {/* Mission */}
          <div className="lg:col-span-7 lg:border-l lg:border-white/15 lg:pl-12">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-emerald-300/80 mb-6">
              Misi Kami
            </p>
            <ol className="divide-y divide-white/15">
              {missions.map((mission, idx) => (
                <li
                  key={idx}
                  className="py-5 first:pt-0 last:pb-0 flex items-baseline gap-5"
                >
                  <span className="text-xs font-mono text-emerald-300/75">
                    0{idx + 1}
                  </span>
                  <p className="text-stone-200 text-base leading-relaxed">
                    {mission}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Core Team - Clean Portrait Style */}
        <section>
          <div className="mb-12">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#2D5A43] mb-2">
              Leadership
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-stone-900">
              Core Team
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {coreTeam.map((member, idx) => {
              const isLogo = !member.photo || member.photo === "/logo.png";
              return (
                <div key={idx} className="group">
                  <div className="aspect-[3/4] rounded-3xl overflow-hidden bg-[#EFEAE0] border border-stone-200/80 mb-4">
                    <img
                      src={member.photo || "/logo.png"}
                      alt={member.name}
                      loading="lazy"
                      className={
                        isLogo
                          ? "w-full h-full object-contain p-10 opacity-85 group-hover:scale-105 transition duration-500"
                          : "w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
                      }
                    />
                  </div>
                  <h3 className="font-semibold text-stone-900 text-base leading-tight">
                    {member.name}
                  </h3>
                  <p className="text-sm text-stone-500 mt-1">{member.role}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}