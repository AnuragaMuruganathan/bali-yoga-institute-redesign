import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import ResponsiveImage from "@/components/ResponsiveImage";

export const metadata: Metadata = { title: "Contact Us", description: "Prepare a message for Bali Yoga Institute." };

export default function ContactPage() {
  return (
    <main className="form-page">
      <section className="form-section standalone" aria-labelledby="contact-title">
        <div className="form-intro"><h1 id="contact-title">Contact Bali Yoga Institute</h1><p>Ask about courses, student life or preparing for your time in Bali.</p><div className="form-note"><h2>Useful details to include</h2><ul className="check-list"><li>Your preferred course and dates.</li><li>Your current yoga experience.</li><li>Any accommodation or arrival questions.</li></ul><div className="form-photo"><ResponsiveImage name="300-hour" alt="A yoga class practising in a Balinese training space" sizes="35vw" /></div><a href="/#courses" className="text-link form-note-bottom">Compare courses <span aria-hidden="true">→</span></a></div></div>
        <EnquiryForm mode="contact" />
      </section>
    </main>
  );
}
