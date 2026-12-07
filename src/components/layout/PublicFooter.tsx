import React from "react";
import Link from "next/link";
import { Terminal, Shield, Lock, ExternalLink } from "lucide-react";

export function PublicFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-10">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded bg-[#0078D4] flex items-center justify-center text-white">
                <Terminal className="w-3.5 h-3.5 stroke-[2.5]" />
              </div>
              <span className="font-bold text-slate-900 text-sm tracking-tight">
                DataQuery<span className="text-[#0284C7]">.in</span>
              </span>
            </div>
            <p className="text-slate-500 max-w-sm text-xs leading-relaxed">
              Hosted, all-in-one data build tool. Ingest multi-format datasets, explore in an in-browser playground (Python, DuckDB, DAX, PySpark, Hadoop, Statistics & ML), trigger Automate pipelines, and train models.
            </p>
            <div className="flex items-center gap-2 mt-4 text-[11px] text-emerald-700 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Production Domain: https://dataquery.in</span>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 uppercase tracking-wider text-[11px] mb-3">
              Product
            </h4>
            <ul className="space-y-2">
              <li><Link href="/app/playground" className="hover:text-[#0284C7]">Visual Playground</Link></li>
              <li><Link href="/connectors" className="hover:text-[#0284C7]">Connectors</Link></li>
              <li><Link href="/library" className="hover:text-[#0284C7]">Function Library</Link></li>
              <li><Link href="/templates" className="hover:text-[#0284C7]">Templates</Link></li>
              <li><Link href="/pricing" className="hover:text-[#0284C7]">Open Source Manifesto</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 uppercase tracking-wider text-[11px] mb-3">
              Engines & BI
            </h4>
            <ul className="space-y-2">
              <li><Link href="/app/playground?tab=python" className="hover:text-[#0284C7]">Python (Pandas)</Link></li>
              <li><Link href="/app/playground?tab=sql" className="hover:text-[#0284C7]">DuckDB SQL</Link></li>
              <li><Link href="/app/playground?tab=dax" className="hover:text-[#0284C7]">Power BI (DAX)</Link></li>
              <li><Link href="/app/playground?tab=statistics" className="hover:text-[#0284C7]">Statistics Engine</Link></li>
              <li><Link href="/app/playground?tab=pyspark" className="hover:text-[#0284C7]">PySpark Distributed</Link></li>
              <li><Link href="/app/playground?tab=hadoop" className="hover:text-[#0284C7]">Hadoop MapReduce</Link></li>
              <li><Link href="/app/playground?tab=ml" className="hover:text-[#0284C7]">Machine Learning</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 uppercase tracking-wider text-[11px] mb-3">
              Security & Trust
            </h4>
            <ul className="space-y-2">
              <li><Link href="/security" className="hover:text-[#0284C7] flex items-center gap-1"><Shield className="w-3 h-3 text-[#0284C7]" /> Security Whitepaper</Link></li>
              <li><span className="text-slate-500">In-Browser Isolation</span></li>
              <li><span className="text-slate-500">Zero Raw Data Telemetry</span></li>
              <li><span className="text-slate-500">SOC2 Type II Ready</span></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© 2026 DataQuery.in. Built for modern analytics engineers and analysts.</p>
          <div className="flex items-center space-x-6">
            <Link href="/security" className="hover:text-slate-900">Privacy Policy</Link>
            <Link href="/security" className="hover:text-slate-900">Terms of Service</Link>
            <a href="https://github.com/AkbarDev/dataquery" target="_blank" rel="noreferrer" className="hover:text-slate-900 flex items-center gap-1">
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
