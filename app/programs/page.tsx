"use client";

import { useState } from "react";
import { Calendar } from "lucide-react";
import { siteData } from "@/data/siteData";

const categories = ["All", "Activity", "Competition", "Research"];

export default function ProgramsPage() {
  const [activeTab, setActiveTab] = useState("All");

  const filtered =
    activeTab === "All"
      ? siteData.programs
      : siteData.programs.filter((p) => p.category === activeTab);

  return (
    <div>
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 text-white pt-36 pb-20 px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">Programs</span>
          <h1 className="text-4xl md:text-5xl font-extrabold">Kegiatan & Publikasi</h1>
          <p className="text-slate-300">Jelajahi aktivitas, kompetisi, dan hasil riset yang telah kami jalankan.</p>
        </div>
      </section>

      <section className="py-16 px-6 max-w-6xl mx-auto">
        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition ${
                activeTab === cat
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Program Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((item) => (
            <div key={item.id} className="bg-white p-7 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold">
                  {item.category}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-400">
                  <Calendar size={14} /> {item.date}
                </span>
              </div>
              <h2 className="text-xl font-bold text-slate-900">{item.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
