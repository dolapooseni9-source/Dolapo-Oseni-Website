import { siteContent } from "@/data/siteContent";

export interface NavItem {
  label: string;
  href: string;
}

export function getNavItems(): NavItem[] {
  const items: NavItem[] = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Portfolio", href: "/work" },
  ];

  // Show Reviews navigation only when real review content is supplied.
  if (siteContent.reviews.length > 0) {
    items.push({ label: "Reviews", href: "/reviews" });
  }

  items.push({ label: "Contact", href: "/contact" });

  return items;
}
