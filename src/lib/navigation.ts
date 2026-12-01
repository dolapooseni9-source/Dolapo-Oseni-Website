import { siteContent } from "@/data/siteContent";

export interface NavItem {
  label: string;
  href: string;
}

export function getNavItems(): NavItem[] {
  const items: NavItem[] = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Why Work With Me", href: "/why-choose-me" },
    { label: "Portfolio", href: "/work" },
  ];

  if (siteContent.reviews.length > 0) {
    items.push({ label: "Testimonials", href: "/reviews" });
  }

  items.push({ label: "Contact", href: "/contact" });

  return items;
}
