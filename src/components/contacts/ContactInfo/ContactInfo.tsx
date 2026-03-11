"use client";

import type { Contact } from "@/types/contact";
import { Avatar } from "@/components/ui/Avatar";
import "./ContactInfo.scss";

interface ContactInfoProps {
  contact: Contact;
}

function InfoRow({ label, value, href }: { label: string; value?: string; href?: string }) {
  if (!value) return null;
  return (
    <div className="info-row">
      <dt className="info-row__label">{label}</dt>
      <dd className="info-row__value">
        {href ? (
          <a href={href} className="info-row__link">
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
    <div className="contact-info">
      <div className="contact-info__header">
        <Avatar name={contact.name} size="lg" />
        <h2 className="contact-info__name">{contact.name}</h2>
      </div>
      <dl className="contact-info__list">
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
