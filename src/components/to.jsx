// src/components/ContactForm.jsx
import React from 'react';
import { useForm } from 'react-hook-form';
import Button from './Button';

/**
 * @param {object} props
 * @param {() => void} [props.onSubmitSuccess] - Callback function to run on successful form submission.
 */
function ContactForm({ onSubmitSuccess }) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log('Form submitted:', data);
    // In a real application, you would send this data to a backend.
    // For this example, we'll just log it and reset the form.
    alert('Pesan Anda telah terkirim! Terima kasih.');
    reset();
    if (onSubmitSuccess) {
      onSubmitSuccess();
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-text mb-1">Nama Lengkap</label>
        <input
          type="text"
          id="name"
          {...register('name', { required: 'Nama lengkap wajib diisi' })}
          className="w-full p-3 rounded-md bg-dark border border-primary/50 text-light focus:ring-secondary focus:border-secondary"
        />
        {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-text mb-1">Email</label>
        <input
          type="email"
          id="email"
          {...register('email', {
            required: 'Email wajib diisi',
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
              message: 'Format email tidak valid',
            },
          })}
          className="w-full p-3 rounded-md bg-dark border border-primary/50 text-light focus:ring-secondary focus:border-secondary"
        />
        {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-text mb-1">Subjek</label>
        <input
          type="text"
          id="subject"
          {...register('subject', { required: 'Subjek wajib diisi' })}
          className="w-full p-3 rounded-md bg-dark border border-primary/50 text-light focus:ring-secondary focus:border-secondary"
        />
        {errors.subject && <p className="mt-1 text-sm text-red-500">{errors.subject.message}</p>}
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-text mb-1">Pesan Anda</label>
        <textarea
          id="message"
          rows="5"
          {...register('message', { required: 'Pesan wajib diisi' })}
          className="w-full p-3 rounded-md bg-dark border border-primary/50 text-light focus:ring-secondary focus:border-secondary"
        ></textarea>
        {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>}
      </div>

      <Button type="submit" variant="secondary" className="w-full">Kirim Pesan</Button>
    </form>
  );
}

export default ContactForm;