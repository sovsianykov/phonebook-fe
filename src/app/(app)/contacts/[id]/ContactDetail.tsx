"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useContactStore } from "@/stores/contactStore";
import { ContactInfo } from "@/components/contacts/ContactInfo";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/layout/PageContainer";
import "./ContactDetail.scss";

export function ContactDetail() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { currentContact, loading, fetchContact, deleteContact, clearCurrentContact } =
    useContactStore();
  const [deleting, setDeleting] = useState(false);

  const id = Number(params.id);

  useEffect(() => {
    fetchContact(id);
    return () => clearCurrentContact();
  }, [id, fetchContact, clearCurrentContact]);

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this contact?")) return;
    setDeleting(true);
    const ok = await deleteContact(id);
    if (ok) {
      router.push("/contacts");
    }
    setDeleting(false);
  };

  if (loading || !currentContact) {
    return (
      <div className="contact-detail__loading">
        <Spinner size="lg" color="blue" />
      </div>
    );
  }

  return (
    <>
      <Header
        title="Contact"
        actions={
          <div className="contact-detail__header-actions">
            <Link href={`/contacts/${id}/edit`}>
              <Button variant="secondary">Edit</Button>
            </Link>
            <Button variant="danger" onClick={handleDelete} loading={deleting}>
              Delete
            </Button>
          </div>
        }
      />
      <PageContainer narrow>
        <ContactInfo contact={currentContact} />
      </PageContainer>
    </>
  );
}
