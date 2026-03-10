"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useContactStore } from "@/stores/contactStore";
import { useDebounce } from "@/hooks/useDebounce";
import { ContactCard } from "@/components/contacts/ContactCard";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { EmptyState } from "@/components/ui/EmptyState";
import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/layout/PageContainer";

export function ContactList() {
  const { contacts, loading, fetchContacts, searchContacts } = useContactStore();
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);

  useEffect(() => {
    if (debouncedQuery.trim()) {
      searchContacts(debouncedQuery.trim());
    } else {
      fetchContacts();
    }
  }, [debouncedQuery, fetchContacts, searchContacts]);

  return (
    <>
      <Header
        title="Contacts"
        actions={
          <Link href="/contacts/new" className="hidden md:block">
            <Button>Add Contact</Button>
          </Link>
        }
      />
      <PageContainer>
        <div className="mb-4">
          <Input
            placeholder="Search contacts..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search contacts"
          />
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Spinner className="h-8 w-8 text-blue-600" />
          </div>
        ) : contacts.length === 0 ? (
          <EmptyState
            title={query ? "No results found" : "No contacts yet"}
            description={
              query
                ? "Try a different search term"
                : "Add your first contact to get started"
            }
            action={
              !query && (
                <Link href="/contacts/new">
                  <Button>Add Contact</Button>
                </Link>
              )
            }
          />
        ) : (
          <div className="space-y-2">
            {contacts.map((contact) => (
              <ContactCard key={contact.id} contact={contact} />
            ))}
          </div>
        )}
      </PageContainer>
    </>
  );
}
