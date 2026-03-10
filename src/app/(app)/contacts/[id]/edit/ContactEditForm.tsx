"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useContactStore } from "@/stores/contactStore";
import { ContactForm } from "@/components/contacts/ContactForm";
import type { ContactFormData } from "@/schemas/contact";
import { Spinner } from "@/components/ui/Spinner";
import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/layout/PageContainer";

export function ContactEditForm() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { currentContact, loading, fetchContact, updateContact, clearCurrentContact } =
    useContactStore();

  const id = Number(params.id);

  useEffect(() => {
    fetchContact(id);
    return () => clearCurrentContact();
  }, [id, fetchContact, clearCurrentContact]);

  const onSubmit = async (data: ContactFormData) => {
    const ok = await updateContact(id, data);
    if (ok) {
      router.push(`/contacts/${id}`);
    }
  };

  if (loading || !currentContact) {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner className="h-8 w-8 text-blue-600" />
      </div>
    );
  }

  return (
    <>
      <Header title="Edit Contact" />
      <PageContainer className="max-w-lg">
        <ContactForm
          defaultValues={{
            name: currentContact.name,
            phone: currentContact.phone,
            email: currentContact.email ?? "",
            address: currentContact.address ?? "",
            notes: currentContact.notes ?? "",
          }}
          onSubmit={onSubmit}
          submitLabel="Save Changes"
          loading={loading}
        />
      </PageContainer>
    </>
  );
}
