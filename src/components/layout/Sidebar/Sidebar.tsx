"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import "./Sidebar.scss";

const navItems = [
  { href: "/contacts", label: "Contacts", icon: "\u{1F464}" },
  { href: "/profile", label: "Profile", icon: "\u{2699}\u{FE0F}" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="sidebar__header">
        <Link href="/contacts" className="sidebar__brand">
          Phonebook
        </Link>
      </div>
      <nav className="sidebar__nav" aria-label="Main navigation">
        {navItems.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`sidebar__link ${active ? "sidebar__link--active" : ""}`}
              aria-current={active ? "page" : undefined}
            >
              <span className="sidebar__icon" aria-hidden="true">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
