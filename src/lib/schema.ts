import { z } from "zod";
import { countries, roles } from "./site";

const phone = z.string().trim().regex(/^\+?[\d\s\-()]{7,20}$/);
const email = z.string().trim().email().max(200);

export const joinSchema = z.object({
  kind: z.literal("join"),
  role: z.enum(roles),
  locale: z.string().max(5),
  name: z.string().trim().min(2).max(120),
  country: z.enum(countries),
  location: z.string().trim().min(2).max(160),
  phone,
  email: email.optional().or(z.literal("")),
  details: z.string().trim().min(2).max(1000),
  consent: z.literal(true),
  website: z.string().max(0).optional(), // honeypot: must stay empty
});

export const contactSchema = z.object({
  kind: z.literal("contact"),
  locale: z.string().max(5),
  name: z.string().trim().min(2).max(120),
  email,
  details: z.string().trim().min(2).max(2000),
  consent: z.literal(true),
  website: z.string().max(0).optional(),
});

export const submissionSchema = z.discriminatedUnion("kind", [joinSchema, contactSchema]);
