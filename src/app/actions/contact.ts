/**
 * Server Actions for Contact Form
 * Handles form submission with server-side validation
 * @see https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations
 */
'use server';

import { z } from 'zod';

// Validation schema
const contactSchema = z.object({
  name: z.string()
    .min(2, 'Nama minimal 2 karakter')
    .max(100, 'Nama maksimal 100 karakter'),
  email: z.string()
    .email('Format email tidak valid')
    .max(255, 'Email terlalu panjang'),
  subject: z.string()
    .min(5, 'Subjek minimal 5 karakter')
    .max(200, 'Subjek maksimal 200 karakter'),
  message: z.string()
    .min(10, 'Pesan minimal 10 karakter')
    .max(5000, 'Pesan maksimal 5000 karakter'),
});

export type ContactFormState = {
  success?: boolean;
  errors?: {
    name?: string[];
    email?: string[];
    subject?: string[];
    message?: string[];
    _form?: string[];
  };
  message?: string;
};

/**
 * Submit contact form with server-side validation
 * TODO: Integrate with Resend API for email delivery
 */
export async function submitContactForm(
  prevState: ContactFormState | null,
  formData: FormData
): Promise<ContactFormState> {
  // Rate limiting check (simple in-memory, production should use Redis)
  // TODO: Implement proper rate limiting
  
  try {
    // Validate form data
    const validated = contactSchema.safeParse({
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message'),
    });

    if (!validated.success) {
      return {
        success: false,
        errors: validated.error.flatten().fieldErrors,
      };
    }

    const { name, email, subject, message } = validated.data;

    // TODO: Send email via Resend API
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: 'Portfolio <noreply@sulthon.dev>',
    //   to: [process.env.CONTACT_EMAIL || 'sulthon@example.com'],
    //   subject: `New Contact: ${subject}`,
    //   html: `
    //     <h2>New Contact Form Submission</h2>
    //     <p><strong>From:</strong> ${name} (${email})</p>
    //     <p><strong>Subject:</strong> ${subject}</p>
    //     <p><strong>Message:</strong></p>
    //     <p>${message.replace(/\n/g, '<br>')}</p>
    //   `,
    // });

    // Simulate email send delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Log for development
    console.log('Contact form submission:', {
      name,
      email,
      subject,
      messageLength: message.length,
      timestamp: new Date().toISOString(),
    });

    return {
      success: true,
      message: 'Pesan berhasil dikirim! Saya akan segera menghubungi Anda.',
    };

  } catch (error) {
    console.error('Contact form error:', error);
    
    return {
      success: false,
      errors: {
        _form: ['Terjadi kesalahan saat mengirim pesan. Silakan coba lagi.'],
      },
    };
  }
}
