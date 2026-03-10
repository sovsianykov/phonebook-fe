"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/contacts", label: "Contacts", icon: "👤" },
  { href: "/profile", label: "Profile", icon: "⚙️" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex md:w-60 md:flex-col md:border-r md:border-gray-200 md:bg-white">
      <div className="flex h-14 items-center border-b border-gray-200 px-4">
        <Link href="/contacts" className="text-lg font-semibold text-gray-900">
          Phonebook
        </Link>
      </div>
      <nav className="flex-1 space-y-1 p-3" aria-label="Main navigation">
        {navItems.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                active
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
              aria-current={active ? "page" : undefined}
            >
              <span aria-hidden="true">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
