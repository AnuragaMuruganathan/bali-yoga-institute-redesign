import ResponsiveImage from "./ResponsiveImage";

type ClosingProps = {
  title?: string;
  text?: string;
  primaryHref?: string;
  primaryLabel?: string;
};

export default function Closing({ title = "Ready to begin your training?", text = "Choose the course that matches your experience and ask for the next available intake.", primaryHref = "/book-now", primaryLabel = "Book your place" }: ClosingProps) {
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="closing-copy">
        <h2 id="closing-title">{title}</h2>
        <p>{text}</p>
        <div className="button-row"><a href={primaryHref} className="button button-light">{primaryLabel}</a><a href="/#courses" className="text-link light-link">Compare courses <span aria-hidden="true">→</span></a></div>
      </div>
      <div className="closing-media"><ResponsiveImage name="100-hour" alt="Yoga students practising together in Bali" sizes="(max-width: 900px) 110vw, 65vw" /></div>
    </section>
  );
}
