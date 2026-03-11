"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/contacts", label: "Contacts", icon: "👤" },
  { href: "/contacts/new", label: "Add", icon: "➕" },
  { href: "/profile", label: "Profile", icon: "⚙️" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
      aria-label="Bottom navigation"
    >
      <div className="flex items-center justify-around py-3">
        {navItems.map((item) => {
          const active =
            item.href === "/contacts"
              ? pathname === "/contacts"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 px-4 py-2 text-sm font-medium transition-colors ${
                active ? "text-blue-600" : "text-gray-600 hover:text-gray-800"
              }`}
              aria-current={active ? "page" : undefined}
            >
              <span className="text-2xl" aria-hidden="true">{item.icon}</span>
              {item.label}
              {active && (
                <span className="mt-0.5 h-1 w-6 rounded-full bg-blue-600" aria-hidden="true" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
