'use server';

import { z } from 'zod';
import { redirect } from 'next/navigation';

const contactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  phone: z.string().min(9, { message: 'Please enter a valid phone number.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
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
  console.log('--- New Contact Form Submission ---');
  console.log(`To: djordje.stojic007@gmail.com`);
  console.log(`Name: ${validatedFields.data.name}`);
  console.log(`Email: ${validatedFields.data.email}`);
  console.log(`Phone: ${validatedFields.data.phone}`);
  console.log(`Message: ${validatedFields.data.message}`);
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
        message: 'Invalid form data.'
    };
  }

  // Simulate payment processing and sending emails
  console.log('--- New Website Order ---');
  console.log(`Package: ${validatedFields.data.package}`);
  console.log(`Customer: ${validatedFields.data.name} <${validatedFields.data.email}>`);
  console.log('Payment successful (simulated).');
  console.log('Email sent to djordje.stojic007@gmail.com (simulated).');
  console.log(`Confirmation email sent to ${validatedFields.data.email} (simulated).`);
  console.log('-------------------------');

  redirect('/thank-you?order=true');
}
