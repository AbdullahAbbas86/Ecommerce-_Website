import React, { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiClock, FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className='bg-white'>
      {/* Hero Section */}
      <div className='bg-gradient-to-r from-slate-900 to-slate-800 text-white py-16 md:py-24'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
          <h1 className='text-4xl md:text-5xl font-bold mb-6'>Get in Touch</h1>
          <p className='text-xl text-gray-300'>We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        </div>
      </div>

      {/* Contact Section */}
      <div className='py-16 md:py-24'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12'>
            {/* Contact Info Cards */}
            {[
              {
                icon: FiPhone,
                title: 'Phone',
                details: ['+1 (800) 123-4567', '+1 (800) 123-4568'],
                color: 'from-blue-500 to-blue-600'
              },
              {
                icon: FiMail,
                title: 'Email',
                details: ['support@shophub.com', 'info@shophub.com'],
                color: 'from-purple-500 to-purple-600'
              },
              {
                icon: FiMapPin,
                title: 'Address',
                details: ['123 Commerce Street', 'New York, NY 10001, USA'],
                color: 'from-teal-500 to-cyan-600'
              }
            ].map((contact, idx) => {
              const IconComponent = contact.icon;
              return (
                <div key={idx} className={`bg-gradient-to-br ${contact.color} text-white rounded-xl p-8 shadow-lg`}>
                  <div className='flex items-start space-x-4'>
                    <div className='bg-white bg-opacity-20 p-4 rounded-lg'>
                      <IconComponent className='text-3xl' />
                    </div>
                    <div>
                      <h3 className='text-xl font-bold mb-3'>{contact.title}</h3>
                      {contact.details.map((detail, i) => (
                        <p key={i} className='text-sm opacity-90 mb-1'>{detail}</p>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Contact Form and Hours */}
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-12'>
            {/* Form */}
            <div>
              <h2 className='text-3xl font-bold text-slate-900 mb-8'>Send Us a Message</h2>
              
              {submitted && (
                <div className='bg-green-100 border border-green-400 text-green-700 px-6 py-4 rounded-lg mb-6'>
                  ✓ Thank you! We've received your message and will get back to you shortly.
                </div>
              )}

              <form onSubmit={handleSubmit} className='space-y-6'>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                  <input
                    type='text'
                    name='name'
                    placeholder='Your Name'
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500'
                  />
                  <input
                    type='email'
                    name='email'
                    placeholder='Your Email'
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500'
                  />
                </div>

                <input
                  type='tel'
                  name='phone'
                  placeholder='Phone Number (Optional)'
                  value={formData.phone}
                  onChange={handleChange}
                  className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500'
                />

                <input
                  type='text'
                  name='subject'
                  placeholder='Subject'
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500'
                />

                <textarea
                  name='message'
                  placeholder='Your Message'
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows='6'
                  className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500'
                ></textarea>

                <button
                  type='submit'
                  className='w-full bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white py-3 rounded-lg font-bold transition transform hover:scale-105'
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Hours and Social */}
            <div>
              <div className='bg-gradient-to-br from-slate-50 to-gray-100 rounded-xl p-8 mb-8'>
                <h3 className='text-2xl font-bold text-slate-900 mb-6 flex items-center space-x-2'>
                  <FiClock /> Business Hours
                </h3>
                <div className='space-y-3'>
                  {[
                    { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM' },
                    { day: 'Saturday', hours: '10:00 AM - 4:00 PM' },
                    { day: 'Sunday', hours: 'Closed' },
                    { day: 'Holidays', hours: 'Closed' }
                  ].map((item, idx) => (
                    <div key={idx} className='flex justify-between items-center pb-3 border-b border-gray-200 last:border-b-0'>
                      <span className='text-gray-700 font-semibold'>{item.day}</span>
                      <span className='text-teal-600 font-semibold'>{item.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Media */}
              <div className='bg-gradient-to-br from-slate-50 to-gray-100 rounded-xl p-8'>
                <h3 className='text-2xl font-bold text-slate-900 mb-6'>Follow Us</h3>
                <p className='text-gray-600 mb-6'>Stay updated with our latest products and offers</p>
                <div className='grid grid-cols-2 gap-4'>
                  {[
                    { icon: FiFacebook, label: 'Facebook', color: 'hover:text-blue-600' },
                    { icon: FiTwitter, label: 'Twitter', color: 'hover:text-blue-400' },
                    { icon: FiInstagram, label: 'Instagram', color: 'hover:text-pink-600' },
                    { icon: FiLinkedin, label: 'LinkedIn', color: 'hover:text-blue-700' }
                  ].map((social, idx) => {
                    const IconComponent = social.icon;
                    return (
                      <a
                        key={idx}
                        href='#'
                        className={`flex items-center justify-center space-x-2 p-4 bg-white rounded-lg border border-gray-200 hover:border-teal-500 transition ${social.color}`}
                      >
                        <IconComponent className='text-2xl' />
                        <span className='text-sm font-semibold text-gray-700'>{social.label}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className='bg-gray-50 py-16 md:py-24'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <h2 className='text-3xl font-bold text-center text-slate-900 mb-12'>Frequently Asked Questions</h2>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
            {[
              {
                q: 'What is your return policy?',
                a: 'We offer a 30-day money-back guarantee on all products. If you\'re not satisfied, simply return the item in its original condition.'
              },
              {
                q: 'How long does shipping take?',
                a: 'Standard shipping takes 5-7 business days. Express shipping is available for 2-3 day delivery at checkout.'
              },
              {
                q: 'Do you ship internationally?',
                a: 'Yes! We ship to most countries worldwide. Shipping costs and delivery times vary by location.'
              },
              {
                q: 'Are your products authentic?',
                a: 'Absolutely. All products are sourced from authorized distributors and come with manufacturer warranty.'
              }
            ].map((faq, idx) => (
              <div key={idx} className='bg-white rounded-lg p-6 border border-gray-200'>
                <h3 className='text-lg font-bold text-slate-900 mb-3'>{faq.q}</h3>
                <p className='text-gray-600'>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
