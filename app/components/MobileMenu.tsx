"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  ["Home", "/"],
  ["About", "/about"],
  ["Courses", "/courses"],
  ["Assessments", "/assessments"],
  ["For Schools", "/schools"]
] as const;

export default function MobileMenu() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <div className="mobile-menu">
      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="menu-lines" aria-hidden="true"><i /><i /><i /></span>
        <span>Menu</span>
      </button>
      <nav
        id="mobile-navigation"
        className="mobile-nav"
        aria-label="Mobile navigation"
        hidden={!isOpen}
      >
        {navItems.map(([label, href]) => (
          <Link key={href} href={href} onClick={() => setIsOpen(false)}>
            {label}
          </Link>
        ))}
        <Link
          href="/enquiries"
          className="nav-cta"
          onClick={() => setIsOpen(false)}
        >
          Make an enquiry
        </Link>
      </nav>
    </div>
  );
}
