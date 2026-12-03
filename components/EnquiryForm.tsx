"use client";

import { FormEvent, useState } from "react";
import { courses } from "@/data/courses";

type EnquiryFormProps = {
  mode: "booking" | "contact";
  initialCourse?: string;
};

export default function EnquiryForm({ mode, initialCourse }: EnquiryFormProps) {
  const [summary, setSummary] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "there");
    const course = String(data.get("course") || "");
    setSummary(`${mode === "booking" ? `Enquiry for ${course}` : "Message"} prepared for ${name}. No information has been sent from this preview.`);
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>Name<input name="name" type="text" autoComplete="name" required placeholder="Your name" /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
        {mode === "booking" ? <>
          <label>Course<select name="course" required defaultValue={initialCourse ?? ""}><option value="" disabled>Select a course</option>{courses.map((course) => <option key={course.slug} value={course.title}>{course.hours} · {course.duration}</option>)}</select></label>
          <label>Preferred intake<input name="intake" type="text" required placeholder="Month or dates" /></label>
        </> : <label className="field-wide">Subject<input name="subject" type="text" required placeholder="How can we help?" /></label>}
        <label className="field-wide">Message<textarea name="message" rows={4} required placeholder={mode === "booking" ? "Tell us about your experience and questions" : "Write your message"} /></label>
      </div>
      <div className="form-actions">
        <button type="submit" className="button">{mode === "booking" ? "Review enquiry" : "Review message"}</button>
        <p>Preview only. A verified business endpoint is required before submissions can be sent.</p>
      </div>
      {summary && <div className="form-status" role="status"><strong>{summary}</strong><p>Connect the approved booking or contact service to enable delivery.</p></div>}
    </form>
  );
}
