"use client";

import type { Contact } from "@/types/contact";
import { Avatar } from "@/components/ui/Avatar";

interface ContactInfoProps {
  contact: Contact;
}

function InfoRow({ label, value, href }: { label: string; value?: string; href?: string }) {
  if (!value) return null;
  return (
    <div className="py-3">
      <dt className="text-sm font-medium uppercase tracking-wide text-gray-600">{label}</dt>
      <dd className="mt-1 text-base text-gray-900">
        {href ? (
          <a href={href} className="text-blue-600 hover:underline">
            {value}
          </a>
        ) : (
          value
        )}
      </dd>
    </div>
  );
}

export function ContactInfo({ contact }: ContactInfoProps) {
  return (
    <div>
      <div className="mb-6 flex flex-col items-center">
        <Avatar name={contact.name} size="lg" />
        <h2 className="mt-3 text-xl font-semibold text-gray-900">{contact.name}</h2>
      </div>
      <dl className="divide-y divide-gray-100">
        <InfoRow label="Phone" value={contact.phone} href={`tel:${contact.phone}`} />
        <InfoRow
          label="Email"
          value={contact.email}
          href={contact.email ? `mailto:${contact.email}` : undefined}
        />
        <InfoRow label="Address" value={contact.address} />
        <InfoRow label="Notes" value={contact.notes} />
      </dl>
    </div>
  );
}
