export const instant = false;
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { siteData } from "@/data/siteData";
import MemberCarousel from "@/components/MemberCarousel";

export default async function DepartmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const dept = siteData.departments.find((d) => d.slug === decodedSlug);

  if (!dept) notFound();

  return (
    <div className="min-h-screen bg-slate-950">
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 text-white pt-36 pb-20 px-6">
        <div className="max-w-4xl mx-auto space-y-4">
          <Link
            href="/departments"
            className="inline-flex items-center gap-1.5 text-sm text-emerald-300 hover:underline"
          >
            <ArrowLeft size={16} /> Back to Departments
          </Link>
          <h1 className="text-4xl md:text-5xl font-extrabold">{dept.name}</h1>
          <p className="text-slate-300 max-w-2xl">{dept.fullDesc}</p>
        </div>
      </section>

      <section className="py-16 px-6 max-w-4xl mx-auto space-y-16">
        {/* Our Members (Carousel Menyamping) */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">Our Members</h2>
          <MemberCarousel members={dept.members} />
        </div>

        {/* What We Do */}
        <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-sm">
          <h2 className="text-2xl font-bold text-white mb-6">What We Do</h2>
          <ul className="space-y-4">
            {dept.projects.map((proj, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-300">
                <CheckCircle2
                  className="text-emerald-400 shrink-0 mt-0.5"
                  size={20}
                />
                <span>{proj}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}