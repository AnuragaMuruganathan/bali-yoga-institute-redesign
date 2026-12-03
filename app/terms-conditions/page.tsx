import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms & Conditions" };
export default function TermsConditionsPage() { return <LegalPage title="Terms & Conditions" description="The terms that should govern course enquiries, bookings and use of this website." requirements={["Course inclusions and payment schedules", "Booking, cancellation and rescheduling terms", "Participant responsibilities and safety", "Website use and intellectual property"]} />; }
