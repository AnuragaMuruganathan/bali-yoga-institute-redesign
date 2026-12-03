import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy" };
export default function PrivacyPolicyPage() { return <LegalPage title="Privacy Policy" description="How personal information should be collected, used and protected." requirements={["Enquiry and booking data collected", "Payment providers and retention practices", "Cookie preferences and visitor rights", "Contact and deletion request process"]} />; }
