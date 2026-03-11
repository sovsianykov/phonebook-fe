"use client";

import Link from "next/link";
import type { Contact } from "@/types/contact";
import { Avatar } from "@/components/ui/Avatar";
import "./ContactCard.scss";

interface ContactCardProps {
  contact: Contact;
}

export function ContactCard({ contact }: ContactCardProps) {
  return (
    <Link href={`/contacts/${contact.id}`} className="contact-card">
      <Avatar name={contact.name} />
      <div className="contact-card__info">
        <p className="contact-card__name">{contact.name}</p>
        <p className="contact-card__phone">{contact.phone}</p>
      </div>
    </Link>
  );
}
