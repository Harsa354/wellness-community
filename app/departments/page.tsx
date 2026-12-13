import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function DepartmentsPage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 text-white pt-36 pb-20 px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">Structure</span>
          <h1 className="text-4xl md:text-5xl font-extrabold">Our Departments</h1>
          <p className="text-slate-300">Kenali setiap divisi yang menggerakkan program dan inovasi kami.</p>
        </div>
      </section>

      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {siteData.departments.map((dept) => (
            <div key={dept.slug} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition flex flex-col justify-between">
              <div className="space-y-3">
                <h2 className="text-2xl font-bold text-slate-900">{dept.name}</h2>
                <p className="text-slate-600 text-sm leading-relaxed">{dept.fullDesc}</p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">{dept.members.length} Members</span>
                <Link
                  href={`/departments/${dept.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 hover:underline"
                >
                  Explore Department <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
