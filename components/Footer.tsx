import { siteData } from "@/data/siteData";
import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-8">
        <div>
          <h3 className="text-white text-xl font-bold tracking-wider">
            {siteData.brandName}
          </h3>
          <p className="mt-2 text-sm max-w-sm text-slate-400">
            {siteData.tagline}
          </p>
          <p className="mt-4 text-sm font-semibold text-emerald-400">
            {siteData.footer.hashtag}
          </p>
        </div>

        <div className="text-sm space-y-3 md:text-right">
          <p className="max-w-xs md:ml-auto whitespace-pre-line leading-relaxed text-slate-300">
            {siteData.footer.address}
          </p>

          <div className="flex flex-col md:items-end gap-2 pt-1">
            <a
              href={`mailto:${siteData.footer.email}`}
              className="inline-flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition"
            >
              <Mail size={16} />
              <span>{siteData.footer.email}</span>
            </a>

            <a
              href="https://www.instagram.com/wellness.telu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>@wellness.telu</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-slate-800 text-xs text-slate-500 text-center">
        © 2026 {siteData.brandName}. All rights reserved.
      </div>
    </footer>
  );
}