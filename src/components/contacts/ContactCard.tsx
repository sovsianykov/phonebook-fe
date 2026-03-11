"use client";

import Link from "next/link";
import type { Contact } from "@/types/contact";
import { Avatar } from "@/components/ui/Avatar";

interface ContactCardProps {
  contact: Contact;
}

export function ContactCard({ contact }: ContactCardProps) {
  return (
    <Link
      href={`/contacts/${contact.id}`}
      className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-4 transition-colors hover:bg-gray-50"
    >
      <Avatar name={contact.name} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-base font-medium text-gray-900">{contact.name}</p>
        <p className="truncate text-sm text-gray-600">{contact.phone}</p>
      </div>
    </Link>
  );
}
