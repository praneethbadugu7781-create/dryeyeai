import Link from "next/link";
import { AppointmentBooking } from "@/components/appointment/AppointmentBooking";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = {
  title: "Book Appointment | DryEye AI",
};

export default function AppointmentPage() {
  return (
    <div className="pt-24 pb-16">
      <div className="section-padding">
        <SectionHeading
          label="Medical Care"
          title="Book a Specialist Consultation"
          description="Connect with board-certified ophthalmologists for comprehensive dry eye evaluation."
        />
        <AppointmentBooking />
        <p className="text-center mt-8 text-slate-500 text-sm">
          <Link href="/" className="text-cyan-400 hover:underline">
            ← Back to home
          </Link>
        </p>
      </div>
    </div>
  );
}
