/**
 * CENTRAL SITE CONTENT CONFIGURATION
 * ----------------------------------
 * Edit this file to update Dolapo Oseni's name, email, Calendly URL,
 * biography, portrait path, freelance profile links, projects, and reviews.
 *
 * Guidelines for editing:
 * - Keep quotes ("...") around text values.
 * - Leave `calendlyUrl` empty ("") until you have your real public Calendly link.
 * - Leave `portrait.src` empty ("") until you place an image file in `public/images/`.
 * - Only add real reviews and projects you have permission to share.
 * - The "Reviews" navigation item and sections automatically appear once you add
 *   at least one entry to `reviews`.
 */

export interface ProfileLink {
  id: string;
  label: string;
  url: string;
  handleNote?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  status: "Client Work" | "Concept" | "Self-initiated";
  year: string;
  summary: string;
  deliverables: string[];
  externalUrl?: string;
  externalLabel?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export interface ReviewItem {
  id: string;
  quote: string;
  reviewerName: string;
  reviewerContext?: string;
  platform: string;
  rating?: number;
  date?: string;
  verifiedLabel?: string;
}

export interface SiteContent {
  owner: {
    name: string;
    monogram: string;
    roleLine: string;
    email: string;
    calendlyUrl: string;
    availabilityLabel: string;
  };
  seo: {
    siteUrl: string;
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
  };
  intro: {
    heading: string;
    paragraphs: string[];
  };
  about: {
    eyebrow: string;
    heading: string;
    lead: string;
    bioParagraphs: string[];
    editHint: string;
    portrait: {
      src: string;
      alt: string;
    };
  };
  work: {
    eyebrow: string;
    heading: string;
    lead: string;
    emptyStateTitle: string;
    emptyStateDescription: string;
  };
  reviewsMeta: {
    eyebrow: string;
    heading: string;
    lead: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    lead: string;
    emailHeading: string;
    emailDescription: string;
    callHeading: string;
    callConfiguredDescription: string;
    callFallbackDescription: string;
    callFallbackLabel: string;
    callConfiguredLabel: string;
    callRequestSubject: string;
    callRequestBody: string;
  };
  profiles: ProfileLink[];
  projects: ProjectItem[];
  reviews: ReviewItem[];
}

export const siteContent: SiteContent = {
  owner: {
    name: "Dolapo Oseni",
    monogram: "DO",
    // Update this short descriptor once you want to specify your specialty.
    roleLine: "Independent Freelancer",
    email: "dolapooseni9@gmail.com",
    // Paste your public Calendly event URL here (example: "https://calendly.com/your-handle/30min").
    // Leave empty ("") to show the email-based "Request a call" option instead.
    calendlyUrl: "",
    availabilityLabel: "Open to select freelance collaborations",
  },
  seo: {
    // Update to your live domain (e.g. "https://dolapooseni.com") once published.
    siteUrl: "https://dolapooseni.example",
    title: "Dolapo Oseni — Personal Freelance Portfolio",
    description:
      "Personal freelance portfolio of Dolapo Oseni. Explore verified platform profiles, learn more, or get in touch by email.",
  },
  hero: {
    eyebrow: "Freelance Portfolio",
    headline: "Dolapo Oseni",
    subheadline:
      "Thoughtful, dependable freelance collaboration—focused on clarity, precision, and clear communication from kickoff to delivery.",
    primaryCtaLabel: "Get in touch",
    secondaryCtaLabel: "Explore profiles",
  },
  intro: {
    heading: "A focused home for my freelance work",
    paragraphs: [
      "Welcome to my personal portfolio. This space brings together my verified freelance profiles, background, and direct ways to start a conversation.",
      "Whether you prefer reaching out directly by email or connecting through your preferred freelance marketplace, I aim to keep every engagement straightforward and transparent.",
    ],
  },
  about: {
    eyebrow: "About",
    heading: "Working with Dolapo Oseni",
    lead: "An independent freelancer dedicated to clear communication, thoughtful execution, and reliable follow-through.",
    // Replace these neutral starter paragraphs with your personal background, skills, and story.
    bioParagraphs: [
      "I am Dolapo Oseni, an independent freelancer working with clients across dedicated freelance platforms and direct engagements.",
      "My approach centers on listening closely to project goals, maintaining clear and timely communication, and delivering careful work without unnecessary complexity.",
      "If you would like to explore working together, you can browse my verified platform profiles or reach out directly by email to start a conversation.",
    ],
    editHint:
      "Profile portrait and detailed biography can be updated in src/data/siteContent.ts.",
    portrait: {
      // Portrait image located in `public/images/dolapo-portrait.jpg`.
      // Replace the file or update `src` below whenever you want a new photo.
      src: "/images/dolapo-portrait.jpg",
      alt: "Portrait of Dolapo Oseni smiling, wearing a black long-sleeve top",
    },
  },
  work: {
    eyebrow: "Portfolio",
    heading: "Selected Work & Case Studies",
    lead: "A dedicated space for featured projects, deliverables, and outcomes as new case studies are published.",
    emptyStateTitle: "Portfolio case studies are being curated",
    emptyStateDescription:
      "Verified project summaries and work samples have not been published to this site yet. In the meantime, you can explore my active freelance profiles or email me directly to request relevant samples.",
  },
  reviewsMeta: {
    eyebrow: "Client Feedback",
    heading: "Reviews & Testimonials",
    lead: "Verified feedback shared directly from client engagements.",
  },
  contact: {
    eyebrow: "Contact",
    heading: "Start a conversation",
    lead: "Reach out directly by email or connect through any of the freelance platforms listed below.",
    emailHeading: "Direct Email",
    emailDescription:
      "Prefer email? Send a brief note about what you are looking for, your timeline, and the best way to reply.",
    callHeading: "Schedule a Call",
    callConfiguredDescription:
      "Choose a convenient time directly on my calendar for a brief introductory conversation.",
    callFallbackDescription:
      "A direct booking calendar link is not active yet. Click below to send a pre-filled email requesting a call time that suits your schedule.",
    callFallbackLabel: "Request a call",
    callConfiguredLabel: "Book a call",
    callRequestSubject: "Call Request — Dolapo Oseni",
    callRequestBody:
      "Hi Dolapo,\n\nI would like to schedule a brief introductory call. Here are a few times that work for me:\n\n- \n\nBest regards,",
  },
  profiles: [
    {
      id: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/dolapo-oseni-7996783b4",
      handleNote: "Professional network",
    },
    {
      id: "upwork",
      label: "Upwork",
      url: "https://www.upwork.com/freelancers/~01c8eec57c5072f292?mp_source=share",
      handleNote: "Freelance profile",
    },
    {
      id: "contra",
      label: "Contra",
      url: "https://contra.com/deborah_oseni_qvh5q0cx",
      handleNote: "Independent portfolio",
    },
    {
      id: "hubstaff",
      label: "Hubstaff",
      url: "https://hubstafftalent.net/profiles/deborah-oseni",
      handleNote: "Talent directory",
    },
    {
      id: "paperza",
      label: "Paperza",
      url: "https://paperza.com/seller/gigs",
      handleNote: "Seller gigs",
    },
    {
      id: "fiverr",
      label: "Fiverr",
      url: "https://www.fiverr.com/s/AGpNWN4",
      handleNote: "Service profile",
    },
  ],
  // Add real project objects here when ready. Example template:
  // {
  //   id: "sample-project",
  //   title: "Project Title",
  //   category: "Category",
  //   status: "Client Work", // or "Concept" or "Self-initiated"
  //   year: "2026",
  //   summary: "Brief factual description of the scope and outcome.",
  //   deliverables: ["Deliverable 1", "Deliverable 2"],
  //   externalUrl: "https://example.com",
  //   externalLabel: "View project",
  // },
  projects: [],
  // Add real client reviews here when ready. Example template:
  // {
  //   id: "upwork-review-1",
  //   quote: "Exact client review wording goes here.",
  //   reviewerName: "Client Name",
  //   reviewerContext: "Project or Company",
  //   platform: "Upwork",
  //   rating: 5,
  //   date: "2026",
  //   verifiedLabel: "Verified Upwork Review",
  // },
  reviews: [],
};

/**
 * Helper: builds the mailto URL for general inquiries or call requests.
 */
export function buildMailtoUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return query
    ? `mailto:${siteContent.owner.email}?${query}`
    : `mailto:${siteContent.owner.email}`;
}

/**
 * Helper: builds a Gmail web compose URL pre-addressed to Dolapo Oseni.
 */
export function buildGmailComposeUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: siteContent.owner.email,
  });
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function hasRealCalendlyUrl(): boolean {
  const url = siteContent.owner.calendlyUrl.trim();
  return url.startsWith("https://") || url.startsWith("http://");
}
