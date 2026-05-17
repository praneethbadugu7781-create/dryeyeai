import Link from "next/link";
import { Eye } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-deep/80">
      <div className="section-padding !py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-400 to-sky-600 flex items-center justify-center">
              <Eye className="w-4 h-4 text-void" />
            </div>
            <span className="font-display font-bold">
              Dry<span className="text-cyan-400">Eye</span> AI
            </span>
          </div>
          <p className="text-slate-500 text-sm text-center">
            © {new Date().getFullYear()} DryEye AI. For educational screening only — not a medical diagnosis.
          </p>
          <div className="flex gap-6 text-sm text-slate-400">
            <Link href="#screening" className="hover:text-cyan-400 transition-colors">
              Screening
            </Link>
            <Link href="/appointment" className="hover:text-cyan-400 transition-colors">
              Doctors
            </Link>
            <Link href="/admin" className="hover:text-cyan-400 transition-colors">
              Doctor Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
