"use client";

import React, { useId, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { contactSchema, donationSchema, eventRegistrationSchema, volunteerSchema } from "@/lib/validators";
import { volunteerCategories, donationTiers } from "@/lib/data";
import { Button, Card, Input, Label, Textarea } from "@/components/ui";
import { cn } from "@/lib/utils";

export function ContactForm() {
  const form = useForm({ resolver: zodResolver(contactSchema), defaultValues: { name: "", email: "", phone: "", subject: "", message: "" } });
  const [loading, setLoading] = useState(false);

  const onSubmit = form.handleSubmit(async (values) => {
    setLoading(true);
    const response = await fetch("/api/v1/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
    setLoading(false);
    if (!response.ok) return toast.error("Unable to send message right now.");
    toast.success("Your message has been sent.");
    form.reset();
  });

  return (
    <Card className="space-y-6">
      <form onSubmit={onSubmit} className="grid gap-4" noValidate>
        <Field label="Name" error={form.formState.errors.name?.message}><Input {...form.register("name")} aria-invalid={!!form.formState.errors.name} /></Field>
        <Field label="Email" error={form.formState.errors.email?.message}><Input type="email" {...form.register("email")} aria-invalid={!!form.formState.errors.email} /></Field>
        <Field label="Phone" error={form.formState.errors.phone?.message}><Input {...form.register("phone")} aria-invalid={!!form.formState.errors.phone} /></Field>
        <Field label="Subject" error={form.formState.errors.subject?.message}><Input {...form.register("subject")} aria-invalid={!!form.formState.errors.subject} /></Field>
        <Field label="Message" error={form.formState.errors.message?.message}><Textarea {...form.register("message")} aria-invalid={!!form.formState.errors.message} /></Field>
        <Button disabled={loading} type="submit">{loading ? "Sending..." : "Send message"}</Button>
      </form>
    </Card>
  );
}

export function VolunteerForm() {
  const form = useForm({ resolver: zodResolver(volunteerSchema), defaultValues: { name: "", age: 18, phone: "", email: "", skills: "", availability: "", city: "", interests: "", emergencyContact: "", category: "Teaching" } });
  const [loading, setLoading] = useState(false);

  const onSubmit = form.handleSubmit(async (values) => {
    setLoading(true);
    const response = await fetch("/api/v1/volunteers", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
    setLoading(false);
    if (!response.ok) return toast.error("Could not submit volunteer application.");
    const payload = await response.json();
    toast.success("Volunteer registration received.");
    if (payload.whatsappInvite) toast.message("WhatsApp invite", { description: payload.whatsappInvite });
    form.reset();
  });

  return (
    <Card className="space-y-6">
      <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2" noValidate>
        <Field label="Name" error={form.formState.errors.name?.message}><Input {...form.register("name")} /></Field>
        <Field label="Age" error={form.formState.errors.age?.message}><Input type="number" {...form.register("age", { valueAsNumber: true })} /></Field>
        <Field label="Phone" error={form.formState.errors.phone?.message}><Input {...form.register("phone")} /></Field>
        <Field label="Email" error={form.formState.errors.email?.message}><Input type="email" {...form.register("email")} /></Field>
        <Field label="Skills" error={form.formState.errors.skills?.message}><Textarea {...form.register("skills")} /></Field>
        <Field label="Availability" error={form.formState.errors.availability?.message}><Textarea {...form.register("availability")} /></Field>
        <Field label="City" error={form.formState.errors.city?.message}><Input {...form.register("city")} /></Field>
        <Field label="Interests" error={form.formState.errors.interests?.message}><Textarea {...form.register("interests")} /></Field>
        <Field label="Emergency contact" error={form.formState.errors.emergencyContact?.message}><Input {...form.register("emergencyContact")} /></Field>
        <Field label="Category" error={form.formState.errors.category?.message}>
          <select className="h-11 w-full rounded-2xl border border-border bg-background px-4 text-sm" {...form.register("category")}>
            {volunteerCategories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </Field>
        <div className="md:col-span-2 flex items-center gap-3">
          <Button disabled={loading} type="submit">{loading ? "Submitting..." : "Register as volunteer"}</Button>
          <p className="text-sm text-muted-foreground">You will receive an email confirmation and WhatsApp invite link after approval.</p>
        </div>
      </form>
    </Card>
  );
}

export function DonationForm() {
  const form = useForm({ resolver: zodResolver(donationSchema), defaultValues: { donorName: "", email: "", phone: "", amount: 1000, type: "one-time" as const, campaignSlug: "", anonymous: false } });
  const [loading, setLoading] = useState(false);

  const onSubmit = form.handleSubmit(async (values) => {
    setLoading(true);
    const response = await fetch("/api/v1/donations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
    setLoading(false);
    if (!response.ok) return toast.error("Donation initialization failed.");
    const payload = await response.json();
    toast.success("Donation ready.");
    if (payload.checkoutUrl) window.location.href = payload.checkoutUrl;
  });

  const tiers = useMemo(() => donationTiers, []);

  return (
    <Card className="space-y-6">
      <div className="grid gap-3 md:grid-cols-3">
        {tiers.map((tier) => (
          <button key={tier.name} type="button" onClick={() => form.setValue("amount", tier.amount)} className={cn("rounded-2xl border border-border p-4 text-left transition hover:bg-muted", form.watch("amount") === tier.amount && "border-primary bg-primary/5") }>
            <p className="font-semibold">{tier.name}</p>
            <p className="text-sm text-muted-foreground">₹{tier.amount.toLocaleString("en-IN")}</p>
          </button>
        ))}
      </div>
      <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2" noValidate>
        <Field label="Name" error={form.formState.errors.donorName?.message}><Input {...form.register("donorName")} placeholder="Optional" /></Field>
        <Field label="Email" error={form.formState.errors.email?.message}><Input type="email" {...form.register("email")} /></Field>
        <Field label="Phone" error={form.formState.errors.phone?.message}><Input {...form.register("phone")} placeholder="Optional" /></Field>
        <Field label="Amount" error={form.formState.errors.amount?.message}><Input type="number" {...form.register("amount", { valueAsNumber: true })} /></Field>
        <Field label="Donation type" error={form.formState.errors.type?.message}>
          <select className="h-11 w-full rounded-2xl border border-border bg-background px-4 text-sm" {...form.register("type")}>
            <option value="one-time">One-time</option>
            <option value="monthly">Monthly recurring</option>
          </select>
        </Field>
        <Field label="Campaign" error={form.formState.errors.campaignSlug?.message}><Input {...form.register("campaignSlug")} placeholder="Optional slug" /></Field>
        <label className="md:col-span-2 flex items-center gap-3 rounded-2xl border border-border p-4">
          <input type="checkbox" {...form.register("anonymous")} />
          <span className="text-sm">Donate anonymously</span>
        </label>
        <div className="md:col-span-2 flex items-center gap-3">
          <Button disabled={loading} type="submit">{loading ? "Processing..." : "Continue to secure payment"}</Button>
          <p className="text-sm text-muted-foreground">Razorpay supports UPI, cards, net banking, and wallets.</p>
        </div>
      </form>
    </Card>
  );
}

export function EventRegistrationForm({ eventSlug }: { eventSlug: string }) {
  const form = useForm({ resolver: zodResolver(eventRegistrationSchema), defaultValues: { name: "", email: "", phone: "", eventSlug, role: "attendee" as const } });
  const [loading, setLoading] = useState(false);

  const onSubmit = form.handleSubmit(async (values) => {
    setLoading(true);
    const response = await fetch("/api/v1/events/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
    setLoading(false);
    if (!response.ok) return toast.error("Unable to register for event.");
    toast.success("Event registration complete.");
    form.reset({ name: "", email: "", phone: "", eventSlug, role: "attendee" });
  });

  return (
    <Card className="space-y-6">
      <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2" noValidate>
        <Field label="Name" error={form.formState.errors.name?.message}><Input {...form.register("name")} /></Field>
        <Field label="Email" error={form.formState.errors.email?.message}><Input type="email" {...form.register("email")} /></Field>
        <Field label="Phone" error={form.formState.errors.phone?.message}><Input {...form.register("phone")} /></Field>
        <Field label="Participation" error={form.formState.errors.role?.message}>
          <select className="h-11 w-full rounded-2xl border border-border bg-background px-4 text-sm" {...form.register("role")}>
            <option value="attendee">Attendee</option>
            <option value="volunteer">Volunteer</option>
          </select>
        </Field>
        <div className="md:col-span-2 flex items-center gap-3">
          <Button disabled={loading} type="submit">{loading ? "Registering..." : "Register for event"}</Button>
          <p className="text-sm text-muted-foreground">You will receive a confirmation email with event details.</p>
        </div>
      </form>
    </Card>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  const id = useId();
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      {React.isValidElement(children) ? React.cloneElement(children as React.ReactElement<{ id?: string }>, { id }) : children}
      {error ? <p className="mt-2 text-sm text-destructive" role="alert">{error}</p> : null}
    </div>
  );
}

