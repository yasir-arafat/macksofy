export interface Testimonial {
  /**
   * Only real, consented quotes whose author agreed to be named belong here.
   * Record in a comment on the entry who confirmed the permission and when.
   * Unconsented illustrative quotes with hardcoded 5-star ratings were removed
   * on 2026-12-22 (E-E-A-T / deceptive-endorsement hygiene).
   */
  name?: string;
  role: string;
  company: string;
  city?: string;
  quote: string;
  /** Stars shown with the quote. Omit when the person gave no rating. */
  rating?: 5;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    // Real quote, sent to Macksofy after a guest session for the college's
    // CSE students on cybersecurity and its career paths. Permission to show
    // his name was confirmed by the site owner on 2026-11-10. No rating:
    // he gave none, so no stars are shown.
    name: "Mukesh Chinta",
    role: "Assistant Professor, Dept of CSE",
    company: "V R Siddhartha Engineering College",
    city: "Vijayawada",
    quote:
      "We thank you wholeheartedly for delivering an excellent session to our students regarding the importance of Cyber Security and the career paths in this domain. I am happy to say that we received a tremendous positive response from our students.",
  },
];
