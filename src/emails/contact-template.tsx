import * as React from 'react';

interface ContactTemplateProps {
  name: string;
  email: string;
  phone: string;
  message: string;
  packageName?: string;
}

export const ContactTemplate: React.FC<Readonly<ContactTemplateProps>> = ({ name, email, phone, message, packageName }) => (
  <div style={{ fontFamily: 'Arial, sans-serif', lineHeight: 1.6, color: '#333' }}>
    <h1 style={{ color: '#5a3d8a' }}>Nova poruka sa Medicus Studio sajta</h1>
    {packageName && (
        <p style={{ fontSize: '18px' }}>
            Klijent je zainteresovan za <strong>{packageName}</strong> paket.
        </p>
    )}
    <hr style={{ border: 'none', borderTop: '1px solid #eee' }} />
    <h2 style={{ color: '#444' }}>Detalji klijenta:</h2>
    <ul>
      <li style={{ marginBottom: '10px' }}><strong>Ime:</strong> {name}</li>
      <li style={{ marginBottom: '10px' }}><strong>Email:</strong> <a href={`mailto:${email}`}>{email}</a></li>
      <li style={{ marginBottom: '10px' }}><strong>Telefon:</strong> {phone}</li>
    </ul>
    <h2 style={{ color: '#444' }}>Poruka:</h2>
    <p style={{
      backgroundColor: '#f9f9f9',
      border: '1px solid #ddd',
      padding: '15px',
      borderRadius: '5px'
    }}>
      {message}
    </p>
    <hr style={{ border: 'none', borderTop: '1px solid #eee' }} />
    <p style={{ fontSize: '12px', color: '#999', marginTop: '20px' }}>
      Ovaj email je automatski generisan sa kontakt forme na Medicus Studio sajtu.
    </p>
  </div>
);
