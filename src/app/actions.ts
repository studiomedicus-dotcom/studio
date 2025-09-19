'use server';

import { z } from 'zod';
import { redirect } from 'next/navigation';

const contactSchema = z.object({
  name: z.string().min(2, { message: 'Ime mora imati najmanje 2 karaktera.' }),
  email: z.string().email({ message: 'Molimo unesite validnu email adresu.' }),
  phone: z.string().min(9, { message: 'Molimo unesite validan broj telefona.' }),
  message: z.string().min(10, { message: 'Poruka mora imati najmanje 10 karaktera.' }),
});

export async function sendEmail(prevState: any, formData: FormData) {
  const validatedFields = contactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    message: formData.get('message'),
  });

  const fromContact = formData.get('fromContact') === 'true';

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // In a real app, you'd use a service like Nodemailer or Resend
  console.log('--- Nova poruka sa kontakt forme ---');
  console.log(`Za: medicusstudio@gmail.com`);
  console.log(`Ime: ${validatedFields.data.name}`);
  console.log(`Email: ${validatedFields.data.email}`);
  console.log(`Telefon: ${validatedFields.data.phone}`);
  console.log(`Poruka: ${validatedFields.data.message}`);
  console.log('------------------------------------');
  
  if (fromContact) {
    redirect('/thank-you?fromContact=true');
  } else {
    redirect('/thank-you');
  }
}
