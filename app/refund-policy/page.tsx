import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Refund Policy" };
export default function RefundPolicyPage() { return <LegalPage title="Refund Policy" description="The client-approved conditions for cancellations, changes and refunds." requirements={["Cancellation and eligibility timeframes", "Deposit and processing-fee treatment", "Approved refund method and timing", "Changes initiated by the institute"]} />; }
