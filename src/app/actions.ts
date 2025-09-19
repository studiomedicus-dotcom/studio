'use server';

import { z } from 'zod';
import { redirect } from 'next/navigation';
import { Resend } from 'resend';
import { ContactTemplate } from '@/emails/contact-template';

const resend = new Resend(process.env.RESEND_API_KEY);

const contactSchema = z.object({
  name: z.string().min(2, { message: 'Ime mora imati najmanje 2 karaktera.' }),
  email: z.string().email({ message: 'Molimo unesite validnu email adresu.' }),
  phone: z.string().min(9, { message: 'Molimo unesite validan broj telefona.' }),
  message: z.string().min(10, { message: 'Poruka mora imati najmanje 10 karaktera.' }),
  fromContact: z.string(),
  packageName: z.string().optional().nullable()
});

export async function sendEmail(prevState: any, formData: FormData) {
  const validatedFields = contactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    message: formData.get('message'),
    fromContact: formData.get('fromContact'),
    packageName: formData.get('packageName')
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  const { name, email, phone, message, fromContact, packageName } = validatedFields.data;

  try {
    await resend.emails.send({
      from: 'Medicus Studio <onboarding@resend.dev>',
      to: 'medicusstudio@gmail.com',
      subject: `Nova poruka od ${name}` + (packageName ? ` - Paket ${packageName}` : ''),
      reply_to: email,
      react: ContactTemplate({ name, email, phone, message, packageName: packageName || undefined }),
    });

  } catch(error) {
    console.error("Email sending error:", error);
    return {
      errors: {
        _form: ['Došlo je do greške prilikom slanja emaila. Molimo pokušajte ponovo kasnije.']
      }
    };
  }

  if (fromContact === 'true') {
    redirect('/thank-you?fromContact=true');
  } else {
    redirect('/thank-you');
  }
}
