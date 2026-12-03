import ResponsiveImage from "@/components/ResponsiveImage";

export default function NotFound() {
  return <main className="legal-page"><section className="legal-section"><div className="section-shell"><div className="section-heading"><div><h1>That page could not be found</h1><p>The address may be outdated. Use one of these direct routes instead.</p></div></div><div className="legal-panel not-found-panel"><div className="not-found-actions"><a href="/" className="button">Return home</a><a href="/#courses" className="button button-secondary">Explore courses</a><a href="/contact-us" className="text-link">Contact the institute <span aria-hidden="true">→</span></a></div><div className="not-found-photo"><ResponsiveImage name="yoga-bali" alt="Yoga practice in Bali" sizes="(max-width: 600px) 110vw, 50vw" /></div></div></div></section></main>;
}
