// src/lib/sendContactEmail.js
// Sends the contact form to kyrolloskaram504@gmail.com using EmailJS —
// a client-side email service that works from a static site with no
// backend server required.
//
// SETUP REQUIRED (one-time, free):
//   1. Create a free account at https://www.emailjs.com
//   2. Add an Email Service (e.g. connect your Gmail) — copy its Service ID
//   3. Create an Email Template. In the template, set the "To email" field
//      to kyrolloskaram504@gmail.com, and use these variables in the body:
//        {{from_name}}, {{from_email}}, {{subject}}, {{message}}
//      Copy the Template ID.
//   4. In EmailJS, go to Account > General and copy your Public Key.
//   5. Create a `.env` file in the project root (copy `.env.example`) and fill in:
//        VITE_EMAILJS_SERVICE_ID=...
//        VITE_EMAILJS_TEMPLATE_ID=...
//        VITE_EMAILJS_PUBLIC_KEY=...
//   6. Restart `npm run dev` / rebuild so Vite picks up the new env vars.
//
// Until these are set, sendContactEmail() throws so the form correctly
// shows the "Transmission failed" state instead of silently pretending
// to succeed.

import emailjs from '@emailjs/browser'

const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export async function sendContactEmail(formData) {
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    console.error(
      'EmailJS is not configured. Add VITE_EMAILJS_SERVICE_ID, ' +
      'VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY to a .env file. ' +
      'See src/lib/sendContactEmail.js for setup steps.'
    )
    throw new Error('Email service not configured')
  }

  await emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      from_name:  formData.name,
      from_email: formData.email,
      subject:    formData.subject || '(no subject)',
      message:    formData.message,
      to_email:   'kyrolloskaram504@gmail.com',
    },
    { publicKey: PUBLIC_KEY }
  )
}
