import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ResponsiveImage from "@/components/ResponsiveImage";
import Closing from "@/components/Closing";
import { courses, getCourse } from "@/data/courses";

const subjects = [
  ["Asana practice", "Develop steadiness, awareness and safe alignment."],
  ["Pranayama", "Explore breath awareness and guided breathing practices."],
  ["Meditation", "Build attention through consistent, grounded practice."],
  ["Yoga philosophy", "Study the ideas that give context to modern practice."],
  ["Anatomy", "Understand functional movement and individual variation."],
  ["Teaching methodology", "Practise sequencing, observation, cueing and feedback."],
];

type CoursePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return courses.map((course) => ({ slug: course.slug })); }

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const course = getCourse((await params).slug);
  return course ? { title: course.title, description: course.summary } : {};
}

export default async function CoursePage({ params }: CoursePageProps) {
  const course = getCourse((await params).slug);
  if (!course) notFound();
  const courseIndex = courses.findIndex((item) => item.slug === course.slug);

  return (
    <main>
      <section className={`page-hero course-hero${courseIndex % 2 ? " reverse" : ""}`} aria-labelledby="course-title">
        <div className="page-hero-copy"><div><h1 id="course-title">{course.title}</h1><p>{course.summary}</p><div className="course-hero-facts"><span>{course.duration}</span><span>{course.level}</span><strong>{course.price} <small>USD</small></strong></div><div className="button-row"><a className="button" href={`/book-now?course=${course.slug}`}>Enquire about this course</a><a className="text-link" href="/#courses">Compare all courses <span aria-hidden="true">→</span></a></div></div></div>
        <div className="page-hero-media"><ResponsiveImage name={course.image} alt={course.title} sizes="(max-width: 900px) 110vw, 75vw" loading="eager" fetchPriority="high" /></div>
      </section>
      <section className="section-frame curriculum-section" aria-labelledby="curriculum-title">
        <div className="section-shell">
          <div className="section-heading"><h2 id="curriculum-title">Build knowledge and teaching confidence</h2><p>{course.focus}</p></div>
          <div className="curriculum-layout"><div className="subject-grid">{subjects.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><aside className="course-notes"><h3>Course at a glance</h3><dl><div><dt>Duration</dt><dd>{course.duration}</dd></div><div><dt>Level</dt><dd>{course.level}</dd></div><div><dt>Starting price</dt><dd>{course.price} USD</dd></div></dl><p>Current dates, accommodation options and inclusions are confirmed during enquiry.</p><a className="text-link" href={`/book-now?course=${course.slug}`}>Ask for course details <span aria-hidden="true">→</span></a></aside></div>
        </div>
      </section>
      <Closing title={`Ask about the ${course.hours.toLowerCase()} course`} text="Tell us about your experience and preferred intake so the team can confirm current availability and inclusions." primaryHref={`/book-now?course=${course.slug}`} primaryLabel="Prepare your enquiry" />
    </main>
  );
}
