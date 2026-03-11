"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactFormData } from "@/schemas/contact";
import { Input } from "@/components/ui/Input";
import { TextArea } from "@/components/ui/TextArea";
import { Button } from "@/components/ui/Button";
import "./ContactForm.scss";

interface ContactFormProps {
  defaultValues?: Partial<ContactFormData>;
  onSubmit: (data: ContactFormData) => Promise<void>;
  submitLabel: string;
  loading?: boolean;
}

export function ContactForm({
  defaultValues,
  onSubmit,
  submitLabel,
  loading = false,
}: ContactFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      address: "",
      notes: "",
      ...defaultValues,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
      <Input
        label="Name"
        placeholder="John Doe"
        {...register("name")}
        error={errors.name?.message}
      />
      <Input
        label="Phone"
        type="tel"
        placeholder="+1 234 567 890"
        {...register("phone")}
        error={errors.phone?.message}
      />
      <Input
        label="Email"
        type="email"
        placeholder="john@example.com"
        {...register("email")}
        error={errors.email?.message}
      />
      <Input
        label="Address"
        placeholder="123 Main St"
        {...register("address")}
        error={errors.address?.message}
      />
      <TextArea
        label="Notes"
        placeholder="Additional notes..."
        {...register("notes")}
        error={errors.notes?.message}
      />
      <Button type="submit" loading={loading} fullWidth>
        {submitLabel}
      </Button>
    </form>
  );
}
