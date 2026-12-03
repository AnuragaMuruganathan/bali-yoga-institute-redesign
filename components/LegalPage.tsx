type LegalPageProps = {
  title: string;
  description: string;
  requirements?: string[];
};

export default function LegalPage({ title, description, requirements = [] }: LegalPageProps) {
  return (
    <main className="legal-page">
      <section className="legal-section" aria-labelledby="legal-title">
        <div className="section-shell">
          <div className="section-heading"><div><h1 id="legal-title">{title}</h1><p>{description}</p></div><a href="/" className="text-link">Back home <span aria-hidden="true">↗</span></a></div>
          <div className="legal-panel">
            <div><h2>Client-approved copy is required</h2><p>The original page contains no policy text. This preview does not invent legal terms or commitments.</p>{requirements.length > 0 && <ul className="legal-requirements">{requirements.map((item) => <li key={item}>{item}</li>)}</ul>}</div>
            <div><p>Before publication, replace this notice with reviewed business policy content.</p><a href="/contact-us" className="button button-small">Contact the institute</a></div>
          </div>
        </div>
      </section>
    </main>
  );
}
