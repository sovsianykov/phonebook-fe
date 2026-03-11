"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import "./BottomNav.scss";

const navItems = [
  { href: "/contacts", label: "Contacts", icon: "\u{1F464}" },
  { href: "/contacts/new", label: "Add", icon: "\u{2795}" },
  { href: "/profile", label: "Profile", icon: "\u{2699}\u{FE0F}" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="bottom-nav" aria-label="Bottom navigation">
      <div className="bottom-nav__list">
        {navItems.map((item) => {
          const active =
            item.href === "/contacts"
              ? pathname === "/contacts"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`bottom-nav__item ${active ? "bottom-nav__item--active" : ""}`}
              aria-current={active ? "page" : undefined}
            >
              <span className="bottom-nav__icon" aria-hidden="true">{item.icon}</span>
              {item.label}
              {active && <span className="bottom-nav__indicator" aria-hidden="true" />}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
