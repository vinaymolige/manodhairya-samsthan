import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7).optional().or(z.literal("")),
  subject: z.string().min(3),
  message: z.string().min(10)
});

export const volunteerSchema = z.object({
  name: z.string().min(2),
  age: z.coerce.number().min(14).max(90),
  phone: z.string().min(7),
  email: z.string().email(),
  skills: z.string().min(2),
  availability: z.string().min(2),
  city: z.string().min(2),
  interests: z.string().min(2),
  emergencyContact: z.string().min(7),
  category: z.string().min(2)
});

export const donationSchema = z.object({
  donorName: z.string().min(2).optional().or(z.literal("")),
  email: z.string().email(),
  phone: z.string().min(7).optional().or(z.literal("")),
  amount: z.coerce.number().min(100),
  type: z.enum(["one-time", "monthly"]),
  campaignSlug: z.string().optional().or(z.literal("")),
  anonymous: z.coerce.boolean().optional()
});

export const eventRegistrationSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  eventSlug: z.string().min(2),
  role: z.enum(["attendee", "volunteer"])
});

