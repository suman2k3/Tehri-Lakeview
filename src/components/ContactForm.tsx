import React, { useState } from 'react';

interface ContactFormProps {
  onSuccess?: () => void;
  className?: string;
}

/**
 * Reusable contact inquiry form shared between the Contact page and the welcome popup.
 */
export const ContactForm: React.FC<ContactFormProps> = ({ onSuccess, className = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email';
    }
    if (!formData.message.trim()) newErrors.message = 'Message content is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const text = `Hello Tehri Lakeview Sunrise Cottages,\n\nI would like to make an inquiry:\n- *Name:* ${formData.name.trim()}\n- *Email:* ${formData.email.trim()}\n- *Message:* ${formData.message.trim()}`;
    const whatsappUrl = `https://wa.me/917840050489?text=${encodeURIComponent(text)}`;

    window.open(whatsappUrl, '_blank');

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
      if (onSuccess) {
        onSuccess();
      }
      setTimeout(() => setIsSuccess(false), 5000);
    }, 500);
  };

  return (
    <div className={className}>
      {isSuccess && (
        <div className="mb-4 p-3.5 bg-green-50 text-green-800 rounded border border-green-200 text-xs font-sans font-light">
          Thank you! Your message has been sent successfully. We will contact you shortly.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 font-sans">
        {/* Name Input */}
        <div>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name"
            className={`w-full px-4 py-2.5 bg-white border text-xs focus:outline-none transition-colors duration-200 ${
              errors.name ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-luxury-gold'
            }`}
          />
          {errors.name && <p className="text-[10px] text-red-500 mt-1">{errors.name}</p>}
        </div>

        {/* Email Input */}
        <div>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className={`w-full px-4 py-2.5 bg-white border text-xs focus:outline-none transition-colors duration-200 ${
              errors.email ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-luxury-gold'
            }`}
          />
          {errors.email && <p className="text-[10px] text-red-500 mt-1">{errors.email}</p>}
        </div>

        {/* Message Textarea */}
        <div>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Message"
            rows={4}
            className={`w-full px-4 py-2.5 bg-white border text-xs focus:outline-none resize-none transition-colors duration-200 ${
              errors.message ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-luxury-gold'
            }`}
          />
          {errors.message && <p className="text-[10px] text-red-500 mt-1">{errors.message}</p>}
        </div>

        {/* Send Button */}
        <div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-typography w-full bg-[#284B63] hover:bg-[#1F3443] text-white py-3 transition-all duration-300 disabled:bg-gray-400 cursor-pointer shadow-md"
          >
            {isSubmitting ? 'Sending...' : 'Send'}
          </button>
        </div>
      </form>
    </div>
  );
};
