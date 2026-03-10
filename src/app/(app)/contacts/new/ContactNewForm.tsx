"use client";

import { useRouter } from "next/navigation";
import { useContactStore } from "@/stores/contactStore";
import { ContactForm } from "@/components/contacts/ContactForm";
import type { ContactFormData } from "@/schemas/contact";
import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/layout/PageContainer";

export function ContactNewForm() {
  const router = useRouter();
  const { createContact, loading } = useContactStore();

  const onSubmit = async (data: ContactFormData) => {
    const ok = await createContact(data);
    if (ok) {
      router.push("/contacts");
    }
  };

  return (
    <>
      <Header title="New Contact" />
      <PageContainer className="max-w-lg">
        <ContactForm onSubmit={onSubmit} submitLabel="Create Contact" loading={loading} />
      </PageContainer>
    </>
  );
}
