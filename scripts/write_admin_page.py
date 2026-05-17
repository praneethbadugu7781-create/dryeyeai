content = """import { DoctorAdminPanel } from "@/components/admin/DoctorAdminPanel";

export const metadata = {
  title: "Doctor Admin | DryEye AI",
  description: "Doctor dashboard to view and manage patient appointment requests",
};

export default function AdminPage() {
  return (
    <TAG className="pt-24 pb-16 min-h-screen">
      <TAG className="section-padding">
        <TAG className="text-center mb-10">
          <span className="text-cyan-400 text-sm font-semibold tracking-widest uppercase">
            Clinic Portal
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-gradient mt-2">
            Doctor Appointment Dashboard
          </h1>
          <p className="text-slate-400 mt-2 max-w-xl mx-auto">
            Sign in to see patient booking requests assigned to you.
          </p>
        </ENDTAG>
        <DoctorAdminPanel />
      </ENDTAG>
    </ENDTAG>
  );
}
"""
content = content.replace("<TAG", "<div").replace("</ENDTAG>", "</div>")

open(r"c:\dryeye\client\src\app\admin\page.tsx", "w", encoding="utf-8").write(content)
