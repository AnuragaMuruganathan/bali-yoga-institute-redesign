import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import ResponsiveImage from "@/components/ResponsiveImage";
import { courses } from "@/data/courses";

export const metadata: Metadata = { title: "Book Your Yoga Teacher Training", description: "Prepare an enquiry for yoga teacher training in Bali." };

type BookNowProps = { searchParams: Promise<{ course?: string | string[] }> };

export default async function BookNowPage({ searchParams }: BookNowProps) {
  const query = (await searchParams).course;
  const slug = Array.isArray(query) ? query[0] : query;
  const initialCourse = courses.find((course) => course.slug === slug)?.title;

  return (
    <main className="form-page">
      <section className="form-section standalone" aria-labelledby="booking-title">
        <div className="form-intro"><h1 id="booking-title">Book your yoga teacher training</h1><p>Tell us which course interests you and when you would like to train.</p><div className="form-note"><h2>What happens next?</h2><ul className="check-list"><li>Review your course and preferred intake.</li><li>Confirm current availability and inclusions.</li><li>Receive booking instructions from the institute.</li></ul><div className="form-photo"><ResponsiveImage name="100-hour" alt="Yoga students practising during teacher training" sizes="35vw" /></div><a href="/contact-us" className="text-link form-note-bottom">Ask a booking question <span aria-hidden="true">→</span></a></div></div>
        <EnquiryForm mode="booking" initialCourse={initialCourse} />
      </section>
    </main>
  );
}
