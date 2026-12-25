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
    // Real client appreciation email, forwarded by the site owner on 2026-12-25
    // to be added to testimonials. Personal phone number and street address
    // deliberately omitted. No job title supplied, so `role` is left blank.
    // No rating: none was given, so no stars are shown.
    name: "Sanket Uppalwar",
    role: "",
    company: "Datamatics",
    city: "Mumbai",
    quote:
      "Thanks for the prompt support across the entire engagement — from my experience this was the fastest Security Testing that we as a team, and I personally, have witnessed. Really appreciate all the efforts you have put in, especially Dhwani Vakhariya for taking all inputs constructively and keeping the entire engagement fluent. Forward my appreciation to the involved testers as well, and I hope to have more engagements with Macksofy Technologies.",
  },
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
