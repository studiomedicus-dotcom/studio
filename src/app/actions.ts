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

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // In a real app, you'd use a service like Nodemailer or Resend
  console.log('--- Nova poruka sa kontakt forme ---');
  console.log(`Za: djordje.stojic007@gmail.com`);
  console.log(`Ime: ${validatedFields.data.name}`);
  console.log(`Email: ${validatedFields.data.email}`);
  console.log(`Telefon: ${validatedFields.data.phone}`);
  console.log(`Poruka: ${validatedFields.data.message}`);
  console.log('------------------------------------');
  
  redirect('/thank-you');
}


const orderSchema = z.object({
  package: z.string(),
  name: z.string().min(2),
  email: z.string().email(),
  card: z.string().min(16),
  expiry: z.string().min(5),
  cvc: z.string().min(3),
});


export async function processOrder(prevState: any, formData: FormData) {
  const validatedFields = orderSchema.safeParse({
    package: formData.get('package'),
    name: formData.get('name'),
    email: formData.get('email'),
    card: formData.get('card-number'),
    expiry: formData.get('expiry-date'),
    cvc: formData.get('cvc'),
  });

  if (!validatedFields.success) {
    return {
        errors: validatedFields.error.flatten().fieldErrors,
        message: 'Nevažeći podaci forme.'
    };
  }

  // Simulate payment processing and sending emails
  console.log('--- Nova porudžbina web sajta ---');
  console.log(`Paket: ${validatedFields.data.package}`);
  console.log(`Kupac: ${validatedFields.data.name} <${validatedFields.data.email}>`);
  console.log('Plaćanje uspešno (simulirano).');
  console.log('Email poslat na djordje.stojic007@gmail.com (simulirano).');
  console.log(`Potvrdni email poslat na ${validatedFields.data.email} (simulirano).`);
  console.log('-------------------------');

  redirect('/thank-you?order=true');
}
