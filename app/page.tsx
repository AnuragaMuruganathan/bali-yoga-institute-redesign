import type { Metadata } from "next";
import ResponsiveImage from "@/components/ResponsiveImage";
import StudentLifeTabs from "@/components/StudentLifeTabs";
import Closing from "@/components/Closing";
import { courses } from "@/data/courses";

export const metadata: Metadata = { title: "Yoga Teacher Training in Bali | Bali Yoga Institute" };

const features = [
  ["Authentic yoga education", "Study asana, breathwork, meditation, philosophy and anatomy as one connected discipline."],
  ["Practical teaching", "Build confidence through sequencing, observation, communication and guided practice."],
  ["Experienced guidance", "Learn with clear instruction, feedback and attention to safe alignment."],
  ["Yoga Alliance pathway", "Explore training designed around internationally recognised yoga education."],
  ["Balanced learning", "Connect traditional knowledge with skills you can apply in a modern class."],
  ["Global community", "Learn alongside practitioners from different countries and experience levels."],
  ["Immersive Bali setting", "Focus on your practice in an environment shaped by nature and mindful living."],
  ["Personal development", "Develop awareness, discipline and confidence on and beyond the mat."],
];

const guides = [
  ["Bali travel guide", "Plan your arrival, local transport and time beyond the training schedule."],
  ["Weather and seasons", "Check seasonal conditions before choosing your training dates."],
  ["Visa guidance", "Confirm current Indonesian entry requirements for your nationality before departure."],
  ["What to pack", "Bring breathable practice wear, essentials and any personal items you rely on."],
  ["Currency", "Indonesia uses the rupiah; check current exchange rates before you travel."],
  ["Internet and SIM cards", "Compare local data options and confirm your phone is compatible and unlocked."],
];

const resources = [
  ["Hatha yoga", "Foundational postures, alignment and steady practice."],
  ["Ashtanga yoga", "A structured sequence linking movement and breath."],
  ["Vinyasa yoga", "Creative, breath-led transitions between postures."],
  ["Yin yoga", "Longer holds with a slower, quieter approach."],
  ["Pranayama", "Breath awareness and traditional breathing practices."],
  ["Meditation", "Attention, observation and consistent practice."],
  ["Yoga philosophy", "Ideas that give context to practice and teaching."],
  ["Anatomy", "Functional knowledge for safer movement and cueing."],
];

const faqs = [
  ["Which course is right for beginners?", "The 100-hour course is the shortest foundation option. Choose it if you want to strengthen your practice and explore the fundamentals of teaching."],
  ["How long does training take?", "Courses range from 11 days for the 100-hour program to 46 days for the 500-hour program."],
  ["Do I need to be flexible?", "No. Training is about understanding your own practice, learning safe alignment and developing the skills to guide others."],
  ["What will I study?", "Subjects include asana, pranayama, meditation, philosophy, anatomy, alignment and teaching methodology."],
  ["Are prices shown in USD?", "Yes. Course prices are displayed in USD and shown as starting prices. Confirm current inclusions before booking."],
];

export default function Home() {
  return (
    <main>
      <section className="hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <div className="hero-copy-inner">
            <h1 id="home-title">Yoga Teacher Training in <em>Bali</em></h1>
            <p>Deepen your practice and learn to teach with confidence in an immersive Bali environment.</p>
            <div className="button-row"><a href="#courses" className="button">Explore courses</a><a href="/book-now" className="button button-secondary">Book now</a></div>
            <ul className="trust-list"><li>Yoga Alliance education</li><li>100–500 hour programs</li><li>Practical teaching experience</li></ul>
          </div>
        </div>
        <div className="hero-media"><ResponsiveImage name="yoga-bali" alt="Students practising yoga during teacher training in Bali" sizes="(max-width: 900px) 120vw, 75vw" loading="eager" fetchPriority="high" /></div>
      </section>

      <section id="about" className="section-frame about-section" aria-labelledby="about-title">
        <div className="section-shell">
          <div className="section-heading"><h2 id="about-title">A complete yoga education in Bali</h2><p>Develop your own practice while learning how to guide others with clarity and care.</p></div>
          <div className="about-grid">
            <div className="about-points">
              <p>Training combines traditional knowledge with practical application, so you understand both the postures and the principles behind them.</p>
              <div className="fact-grid"><div><h3>Practice</h3><p>Asana, pranayama and meditation.</p></div><div><h3>Understanding</h3><p>Philosophy, anatomy and alignment.</p></div><div><h3>Teaching</h3><p>Sequencing, communication and feedback.</p></div></div>
              <a href="#courses" className="text-link">Find your training path <span aria-hidden="true">→</span></a>
            </div>
            <div className="image-panel arch-image"><ResponsiveImage name="500-hour" alt="A group yoga practice in a Balinese training shala" sizes="(max-width: 900px) 110vw, 65vw" /></div>
          </div>
        </div>
      </section>

      <section id="courses" className="section-frame courses-section" aria-labelledby="courses-title">
        <div className="section-shell">
          <div className="section-heading"><h2 id="courses-title">Yoga teacher training courses</h2><p>Four paths for different experience levels and available time. Prices start in USD.</p></div>
          <div className="course-grid">
            {courses.map((course) => <article className="course-card" key={course.slug}>
              <div className="course-image"><ResponsiveImage name={course.image} alt={course.title} sizes="(max-width: 600px) 110vw, (max-width: 1000px) 50vw, 40vw" /></div>
              <div className="course-body"><h3>{course.cardTitle}</h3><p>{course.summary}</p><div className="course-meta"><span>{course.duration}</span><span>{course.level}</span></div><div className="course-bottom"><strong>{course.price}</strong><a href={`/courses/${course.slug}`} className="text-link" aria-label={`View ${course.title}`}>View course <span aria-hidden="true">→</span></a></div></div>
            </article>)}
          </div>
        </div>
      </section>

      <section id="why" className="section-frame section-dark why-section" aria-labelledby="why-title">
        <div className="section-shell">
          <div className="section-heading"><h2 id="why-title">Why choose Bali Yoga Institute?</h2><p>A balanced approach to practice, teaching and personal development.</p></div>
          <div className="feature-grid">{features.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>

      <section id="student-life" className="section-frame life-section" aria-labelledby="life-title">
        <div className="section-shell">
          <div className="section-heading"><h2 id="life-title">Student life in Bali</h2><p>Practical guidance for your stay, arrival and time beyond the classroom.</p></div>
          <div className="life-grid"><div className="image-panel"><ResponsiveImage name="300-hour" alt="Students practising yoga together in Bali" sizes="(max-width: 900px) 110vw, 65vw" /></div><StudentLifeTabs /></div>
        </div>
      </section>

      <section id="bali-guide" className="section-frame guide-section" aria-labelledby="guide-title">
        <div className="section-shell">
          <div className="section-heading"><h2 id="guide-title">Plan your Bali journey</h2><p>Essential topics to review before you travel. Always confirm current local requirements.</p></div>
          <div className="guide-grid">{guides.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>

      <section id="resources" className="section-frame resources-section" aria-labelledby="resources-title">
        <div className="section-shell">
          <div className="section-heading"><h2 id="resources-title">Study beyond the mat</h2><p>Explore the practices and ideas that shape a well-rounded yoga education.</p></div>
          <div className="resources-grid">
            <div className="resource-feature"><div className="resource-feature-image"><ResponsiveImage name="200-hour" alt="A student practising alignment during yoga training" sizes="(max-width: 900px) 110vw, 55vw" /></div><div><h3>Learn with purpose</h3><p>Connect movement, breath, attention and functional understanding.</p><a href="/courses/200-hour" className="text-link light-link">Explore the 200-hour course <span aria-hidden="true">→</span></a></div></div>
            <div className="resource-list">{resources.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
          </div>
        </div>
      </section>

      <section id="faq" className="section-frame faq-section" aria-labelledby="faq-title">
        <div className="section-shell">
          <div className="section-heading"><h2 id="faq-title">Yoga teacher training FAQs</h2><p>Clear answers to help you choose your next step.</p></div>
          <div className="faq-layout"><div className="faq-intro"><h3>Still deciding?</h3><p>Tell us about your experience, goals and available time.</p><a href="/contact-us" className="button button-secondary">Ask a question</a><div className="faq-photo"><ResponsiveImage name="500-hour" alt="Students learning yoga together in Bali" sizes="(max-width: 900px) 110vw, 65vw" /></div></div><div className="faq-list">{faqs.map(([question, answer], index) => <details key={question} name="home-faq" open={index === 0}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}<a className="faq-course-link" href="#courses">Compare course durations and prices <span aria-hidden="true">→</span></a></div></div>
        </div>
      </section>

      <Closing />
    </main>
  );
}
