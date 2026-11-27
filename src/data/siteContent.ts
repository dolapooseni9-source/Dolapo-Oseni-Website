/**
 * CENTRAL SITE CONTENT CONFIGURATION
 * ----------------------------------
 * Edit this file to update Dolapo Oseni's name, email, Calendly URL,
 * biography, portrait path, services, Google Drive portfolio folder link,
 * freelance profile links, self-initiated concept projects, and testimonials.
 *
 * Guidelines for editing:
 * - Keep quotes ("...") around text values.
 * - Leave `calendlyUrl` empty ("") until you have your real public Calendly link.
 * - Make sure the Google Drive portfolio folder is shared as "Anyone with the link"
 *   with "Viewer" permission (not Editor) and contains only files you may share publicly.
 */

export interface ProfileLink {
  id: string;
  label: string;
  url: string;
  handleNote?: string;
}

export interface ServiceGroup {
  id: string;
  index: string;
  title: string;
  description: string;
  items: string[];
}

export interface ConceptProject {
  slug: string;
  id: string;
  title: string;
  category: string;
  badge: "Self-initiated concept — not client work";
  tagline: string;
  summary: string;
  fictionalBrief: string;
  demonstrates: string[];
  disclaimer: string;
  mockupKind: "shopify" | "service-web" | "mobile-chatbot";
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
  category: string;
  reviewerName: string;
  quote: string;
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
    headlinePrefix: string;
    headlineAccent: string;
    subheadline: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
  };
  intro: {
    heading: string;
    paragraphs: string[];
  };
  services: {
    eyebrow: string;
    heading: string;
    lead: string;
    groups: ServiceGroup[];
  };
  googleDrive: {
    url: string;
    buttonLabel: string;
    shortNote: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    lead: string;
    bioParagraphs: string[];
    portrait: {
      src: string;
      alt: string;
    };
  };
  work: {
    eyebrow: string;
    heading: string;
    lead: string;
    conceptsEyebrow: string;
    conceptsHeading: string;
    conceptsLead: string;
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
  concepts: ConceptProject[];
  projects: ProjectItem[];
  reviews: ReviewItem[];
}

export const siteContent: SiteContent = {
  owner: {
    name: "Dolapo Oseni",
    monogram: "DO",
    roleLine: "Digital Services & Freelance Portfolio",
    email: "dolapooseni9@gmail.com",
    // Paste your public Calendly event URL here (example: "https://calendly.com/your-handle/30min").
    // Leave empty ("") to show the email-based "Request a call" option instead.
    calendlyUrl: "",
    availabilityLabel: "Open to select freelance collaborations",
  },
  seo: {
    // Update to your live domain (e.g. "https://your-site.vercel.app") once published.
    siteUrl: "https://dolapooseni.example",
    title: "Dolapo Oseni — Freelance Digital Portfolio",
    description:
      "Portfolio of Dolapo Oseni featuring web design and development, Shopify e-commerce, mobile apps, chatbots, AI video, digital marketing, and virtual support.",
  },
  hero: {
    eyebrow: "Dolapo Oseni · Freelance Portfolio",
    headlinePrefix: "Digital craft built for ",
    headlineAccent: "clarity, momentum, and growth.",
    subheadline:
      "Designing and building responsive websites, Shopify storefronts, mobile experiences, AI video, and growth systems—with clear communication from kickoff to delivery.",
    primaryCtaLabel: "Explore work & concepts",
    secondaryCtaLabel: "View Portfolio & Samples",
  },
  intro: {
    heading: "Thoughtful execution across design, build, and growth",
    paragraphs: [
      "Welcome to my personal portfolio. This space brings together the services I offer, self-initiated design and development concepts, verified client testimonials, and direct ways to start a conversation.",
      "Whether you are launching a new storefront, refining your digital presence, or automating recurring workflows, every engagement stays structured, transparent, and easy to follow.",
    ],
  },
  services: {
    eyebrow: "Services",
    heading: "Capabilities tailored to your goals",
    lead: "Focused support spanning websites, mobile and chatbot experiences, AI video production, marketing, and day-to-day operations.",
    groups: [
      {
        id: "web-design-ecommerce",
        index: "01",
        title: "Web, UX/UI & E-Commerce",
        description:
          "Responsive interfaces, brand-aligned websites, and tailored online storefronts designed for clarity across desktop and mobile.",
        items: [
          "Web development and e-commerce",
          "Shopify development",
          "Website design",
          "UX/UI design",
        ],
      },
      {
        id: "apps-ai-automation",
        index: "02",
        title: "Mobile, AI & Automation",
        description:
          "Practical product builds, automated conversational flows, and modern visual content tools built to streamline engagement.",
        items: [
          "Mobile app development",
          "Chatbot development",
          "AI video",
          "YouTube automation",
        ],
      },
      {
        id: "marketing-operations",
        index: "03",
        title: "Marketing, Consulting & Operations",
        description:
          "Consistent audience communication, structured planning, and reliable operational assistance.",
        items: [
          "Social media marketing",
          "Email marketing",
          "Consulting",
          "Project management",
          "Virtual assistance",
        ],
      },
    ],
  },
  googleDrive: {
    url: "https://drive.google.com/drive/folders/18zYHl_4HXDv-yiWw1BT9ObgsLoVMZZWb",
    buttonLabel: "View Portfolio & Samples",
    shortNote:
      "Opens my shared Google Drive portfolio folder in a new tab.",
  },
  about: {
    eyebrow: "About",
    heading: "Working with Dolapo Oseni",
    lead: "An independent freelancer focused on thoughtful design, clean execution, and clear communication at every step.",
    bioParagraphs: [
      "I am Dolapo Oseni, an independent freelancer supporting businesses and creators across website design and development, Shopify storefronts, mobile apps, chatbots, AI video, marketing, and operations.",
      "My approach centers on listening closely to project goals, keeping communication plain and dependable, and delivering polished work without unnecessary complexity.",
      "You can browse my self-initiated concepts, inspect my Google Drive portfolio samples, read client feedback, or reach out directly by email to discuss an upcoming collaboration.",
    ],
    portrait: {
      src: "/images/dolapo-portrait.jpg",
      alt: "Portrait of Dolapo Oseni smiling, wearing a black long-sleeve top",
    },
  },
  work: {
    eyebrow: "Portfolio & Concepts",
    heading: "Work Samples & Concept Studies",
    lead: "Browse original, self-initiated concepts created to demonstrate capability across e-commerce, web design, and mobile/chatbot UX, alongside my shared Google Drive portfolio folder.",
    conceptsEyebrow: "Original Showcase",
    conceptsHeading: "Self-initiated concepts",
    conceptsLead:
      "Each study below is an original fictional concept built to demonstrate layout craft, responsive structure, and interface thinking—clearly separated from paid client work.",
  },
  reviewsMeta: {
    eyebrow: "Feedback",
    heading: "Client Testimonials",
    lead: "Direct quotes shared by clients across design, development, SEO, email marketing, AI video, mobile apps, and chatbots.",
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
      url: "https://paperza.com/gigs/6b079eb510c70f3225b29eb9",
      handleNote: "Service listing",
    },
    {
      id: "fiverr",
      label: "Fiverr",
      url: "https://www.fiverr.com/s/AGpNWN4",
      handleNote: "Service profile",
    },
  ],
  concepts: [
    {
      slug: "sable-and-silk-storefront",
      id: "concept-shopify",
      title: "Sable & Silk — Botanical Storefront",
      category: "Shopify Development & E-Commerce",
      badge: "Self-initiated concept — not client work",
      tagline:
        "Fictional luxury e-commerce storefront architecture demonstrating collection browsing, product cards, and mobile checkout-ready UI.",
      summary:
        "A dark editorial Shopify storefront concept for a fictional botanical skincare brand, focusing on calm visual pacing, variant selection, and clear shopping cart drawer ergonomics.",
      fictionalBrief:
        "Fictional brief: Sable & Silk is an imagined modern skincare studio seeking an uncluttered online storefront where shoppers can explore signature serums by routine, inspect ingredient highlights, and preview a slide-over shopping bag on any screen size.",
      demonstrates: [
        "Shopify-style collection filtering and product card hierarchy",
        "Responsive variant selector and accessible shopping bag UI states",
        "High-contrast editorial typography paired with dark storefront merchandising",
      ],
      disclaimer:
        "Static front-end concept demonstration only. No Shopify store, live inventory, payment processor, or checkout backend is connected.",
      mockupKind: "shopify",
    },
    {
      slug: "kestrel-advisory-web",
      id: "concept-service-web",
      title: "Kestrel Advisory — Studio & Service Web",
      category: "Website Design & UX/UI Design",
      badge: "Self-initiated concept — not client work",
      tagline:
        "Fictional service-business website demonstrating structured service clarity, responsive layout adaptation, and clear consultation CTAs.",
      summary:
        "A responsive multi-breakpoint website concept for a fictional independent business advisory practice, built to show how complex service offerings become approachable across desktop and mobile.",
      fictionalBrief:
        "Fictional brief: Kestrel Advisory is an imagined boutique operations consultancy needing a high-trust web presence that presents tiered advisory scopes, answers key onboarding questions, and guides visitors smoothly to request an introductory call.",
      demonstrates: [
        "Responsive desktop-to-mobile grid structure and typographic scale",
        "Clear service breakdown and scannable consultation pathways",
        "Consistent focus states, readable dark-surface contrast, and balanced whitespace",
      ],
      disclaimer:
        "Static front-end concept demonstration only. Kestrel Advisory is a fictional brand and does not represent a paid client engagement.",
      mockupKind: "service-web",
    },
    {
      slug: "nori-assist-chatbot",
      id: "concept-mobile-chatbot",
      title: "Nori Assist — Client App & Chatbot UI",
      category: "Mobile App Development & Chatbot Development",
      badge: "Self-initiated concept — not client work",
      tagline:
        "Fictional mobile companion app and scripted support assistant with an interactive static front-end conversation preview.",
      summary:
        "A mobile-first onboarding companion and customer support chatbot interface concept for a fictional service workspace, pairing quick-reply question chips with clean status cards.",
      fictionalBrief:
        "Fictional brief: Nori Assist is an imagined mobile portal designed to help busy customers check milestone status and get instant answers to common scheduling and onboarding questions outside business hours.",
      demonstrates: [
        "Mobile app card layout, touch-friendly spacing, and bottom-bar ergonomics",
        "Structured quick-reply chatbot conversation flow and clear fallback handoff",
        "Accessible interactive state transitions without external backend calls",
      ],
      disclaimer:
        "Interactive static front-end demo only. All prompt replies are pre-written in the browser UI—no live AI model, chatbot API, or database is connected.",
      mockupKind: "mobile-chatbot",
    },
  ],
  // Add real paid client project case studies here when ready to publish them.
  projects: [],
  reviews: [
    {
      id: "review-madison-hayes",
      category: "Website Design",
      reviewerName: "Madison Hayes",
      quote:
        "Dolapo redesigned our website and it looks far more professional. We've had more enquiries since it went live.",
    },
    {
      id: "review-liam-cooper",
      category: "Website Design",
      reviewerName: "Liam Cooper",
      quote:
        "The design was clean, modern and exactly what we asked for. Communication was clear from start to finish.",
    },
    {
      id: "review-olabisi-adeleke",
      category: "Website Design",
      reviewerName: "Olabisi Adeleke",
      quote:
        "They delivered our website on time and made the revisions quickly. I'd happily work with them again.",
    },
    {
      id: "review-noah-bennett",
      category: "Website Design",
      reviewerName: "Noah Bennett",
      quote:
        "Our old site was confusing for visitors. Dolapo made it simple to navigate and easy to read on mobile.",
    },
    {
      id: "review-charles-george",
      category: "AI Video",
      reviewerName: "Charles George",
      quote:
        "They turned our idea into a short video that explained our product clearly. We now use it across our social media.",
    },
    {
      id: "review-adeyemi-joshua",
      category: "AI Video",
      reviewerName: "Adeyemi Joshua",
      quote:
        "The AI video Dolapo made for us was sharp and engaging. It was ready faster than we expected.",
    },
    {
      id: "review-mason-reed",
      category: "SEO",
      reviewerName: "Mason Reed",
      quote:
        "Dolapo improved our Google rankings for our main keywords, and our website traffic has grown steadily.",
    },
    {
      id: "review-ethan-brooks",
      category: "SEO",
      reviewerName: "Ethan Brooks",
      quote:
        "They explained the SEO plan in plain language and sent regular reports so we always knew what was happening.",
    },
    {
      id: "review-ria-khran",
      category: "SEO",
      reviewerName: "Ria Khran",
      quote:
        "We now appear for searches we were invisible for before. The process was professional and transparent.",
    },
    {
      id: "review-james-walker",
      category: "Email Marketing",
      reviewerName: "James Walker",
      quote:
        "Dolapo set up our email campaigns and the open rates improved noticeably. The emails look great.",
    },
    {
      id: "review-harper-collins",
      category: "Email Marketing",
      reviewerName: "Harper Collins",
      quote:
        "They built an automated welcome sequence for us that saves time and keeps customers engaged.",
    },
    {
      id: "review-ava-richardson",
      category: "Email Marketing",
      reviewerName: "Ava Richardson",
      quote:
        "Clear writing, good design and reliable delivery. Our email list has become a real sales channel.",
    },
    {
      id: "review-daniel-parker",
      category: "Website Development",
      reviewerName: "Daniel Parker",
      quote:
        "Dolapo built our website exactly to spec. It's fast, secure and works smoothly on every device.",
    },
    {
      id: "review-amelia-clarke",
      category: "Website Development",
      reviewerName: "Amelia Clarke",
      quote:
        "They solved technical problems our previous developer couldn't, and explained everything clearly.",
    },
    {
      id: "review-sophie-williams",
      category: "Website Development",
      reviewerName: "Sophie Williams",
      quote:
        "Our custom features work just as we described. Professional development and good support after launch.",
    },
    {
      id: "review-charlotte-mitchell",
      category: "Mobile App Development",
      reviewerName: "Charlotte Mitchell",
      quote:
        "Dolapo turned our idea into a working mobile app. Our users find it easy to use.",
    },
    {
      id: "review-leah-marcus",
      category: "Mobile App Development",
      reviewerName: "Leah Marcus",
      quote:
        "They kept us updated at every stage of the app build and fixed issues quickly after testing.",
    },
    {
      id: "review-john-ben",
      category: "Chatbot",
      reviewerName: "John Ben",
      quote:
        "The chatbot Dolapo built now answers our customers' common questions, which saves our team a lot of time.",
    },
    {
      id: "review-adams-prince",
      category: "Chatbot",
      reviewerName: "Adams Prince",
      quote:
        "Setup was smooth and the chatbot sounds natural. Customers get quick answers, even outside working hours.",
    },
  ],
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
