// src/lib/contactSchema.js
// Zod schema for the contact form, used with react-hook-form via
// @hookform/resolvers/zod. Keep validation rules here in one place so
// the form component and any future server-side check stay in sync.

import { z } from 'zod'

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Name is required')
    .max(100, 'Name is too long'),

  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .email('Enter a valid email address'),

  subject: z
    .string()
    .trim()
    .max(150, 'Subject is too long')
    .optional()
    .or(z.literal('')),

  message: z
    .string()
    .trim()
    .min(1, 'Message is required')
    .min(10, 'Message should be at least 10 characters')
    .max(5000, 'Message is too long'),
})
