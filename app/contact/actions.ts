'use server';

import { z } from 'zod';
import { db } from '@/lib/db/drizzle';
import { contactMessages } from '@/lib/db/schema';

export type ContactFormState = {
  error?: string;
  success?: string;
};

const contactMessageSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, 'Please enter your first name.')
    .max(100, 'First name is too long.'),
  lastName: z
    .string()
    .trim()
    .min(1, 'Please enter your last name.')
    .max(100, 'Last name is too long.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(255, 'Email address is too long.'),
  subject: z
    .string()
    .trim()
    .min(1, 'Please enter a subject.')
    .max(255, 'Subject is too long.'),
  message: z
    .string()
    .trim()
    .min(10, 'Please add a little more detail (at least 10 characters).')
    .max(5000, 'Your message is too long. Please keep it under 5000 characters.'),
});

export async function submitContactMessage(
  _previousState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const parsed = contactMessageSchema.safeParse({
    firstName: formData.get('firstName') ?? '',
    lastName: formData.get('lastName') ?? '',
    email: formData.get('email') ?? '',
    subject: formData.get('subject') ?? '',
    message: formData.get('message') ?? '',
  });

  if (!parsed.success) {
    return {
      error:
        parsed.error.issues[0]?.message ??
        'Please check the form and try again.',
    };
  }

  try {
    await db.insert(contactMessages).values(parsed.data);
  } catch (error) {
    console.error('Failed to store contact message:', error);
    return {
      error:
        'We could not send your message right now. Please try again in a few minutes.',
    };
  }

  return {
    success:
      'Thanks for getting in touch. Your message has been received and we will reply by email as soon as we can.',
  };
}
