import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaGlobe, FaLinkedinIn, FaTwitter } from 'react-icons/fa'
import { FaEnvelope, FaLocationDot, FaPhone } from 'react-icons/fa6'
import emailjs from '@emailjs/browser'

// Initialize EmailJS with your Public Key
emailjs.init('3Hx4ZPF5frGPIRLxM')

const Contact = () => {
  const formRef = useRef()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState('') // 'success', 'error', or ''

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus('')

    try {
      await emailjs.send(
        'service_8og7k5q',
        'template_f2o13sr',
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: 'ksiam1892@gmail.com' // Your email
        }
      )
      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setStatus(''), 3000)
    } catch (error) {
      console.error('Failed to send email:', error)
      setStatus('error')
      setTimeout(() => setStatus(''), 3000)
    } finally {
      setLoading(false)
    }
  }

  return (
     <motion.div   
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    viewport={{ once: true }}
    id='contact'
    className='py-20 bg-[var(--color-dark-200)] text-white'
    >
      <div className='container mx-auto px-6'>
        <h2 className='text-3xl font-bold mb-4 text-center'>
          Get In 
          <span className='text-[var(--color-purple)]'> Touch</span>
        </h2>
        <div className='mx-auto mt-12 grid max-w-5xl gap-14 lg:grid-cols-[3fr_2fr] lg:gap-24'>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-7">
              <div>
                <label htmlFor="name" className="mb-3 block text-lg font-medium text-gray-300">
                  Your Name
                </label>
                <input
                  className='w-full rounded-xl border border-white/10 bg-[var(--color-dark-300)] px-5 py-4 text-white outline-none transition focus:border-[var(--color-purple)] focus:ring-2 focus:ring-[var(--color-purple)]/30'
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-3 block text-lg font-medium text-gray-300">
                  Email Address
                </label>
                <input
                  className='w-full rounded-xl border border-white/10 bg-[var(--color-dark-300)] px-5 py-4 text-white outline-none transition focus:border-[var(--color-purple)] focus:ring-2 focus:ring-[var(--color-purple)]/30'
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-3 block text-lg font-medium text-gray-300">
                  Your Message
                </label>
                <textarea
                  className='min-h-52 w-full resize-y rounded-xl border border-white/10 bg-[var(--color-dark-300)] px-5 py-4 text-white outline-none transition focus:border-[var(--color-purple)] focus:ring-2 focus:ring-[var(--color-purple)]/30'
                  id="message"
                  name="message"
                  placeholder="Write your message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
                <button 
                  type='submit' 
                  disabled={loading}
                  className='mt-7 w-full rounded-xl bg-[var(--color-purple)] px-6 py-4 text-lg font-semibold transition hover:bg-violet-600 disabled:opacity-50 disabled:cursor-not-allowed'
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </div>

              {status === 'success' && (
                <div className='rounded-xl bg-green-900/30 border border-green-500 p-4 text-green-400'>
                  ✓ Message sent successfully! I'll get back to you soon.
                </div>
              )}
              {status === 'error' && (
                <div className='rounded-xl bg-red-900/30 border border-red-500 p-4 text-red-400'>
                  ✗ Failed to send message. Please try again.
                </div>
              )}
            </form>

            <div className='space-y-8'>
              <div className='flex gap-5'>
                <FaLocationDot className='mt-1 shrink-0 text-3xl' />
                <div>
                  <h3 className='text-xl font-semibold'>Location</h3>
                  <p className='mt-2 text-lg text-gray-400'>Dhaka, Bangladesh</p>
                </div>
              </div>

              <div className='flex gap-5'>
                <FaEnvelope className='mt-1 shrink-0 text-3xl' />
                <div>
                  <h3 className='text-xl font-semibold'>Email</h3>
                  <a href='mailto:ksiam1892@gmail.com' className='mt-2 block text-lg text-gray-400 transition hover:text-[var(--color-purple)]'>ksiam1892@gmail.com</a>
                </div>
              </div>
              
              <div className='pt-5'>
                <h3 className='text-xl font-semibold'>Follow Me</h3>
                <div className='mt-5 flex gap-4'>
                  <a href='#' aria-label='GitHub' className='grid h-14 w-14 place-items-center rounded-full bg-[var(--color-dark-300)] text-xl transition hover:bg-[var(--color-purple)]'><FaGithub /></a>
                  <a href='#' aria-label='LinkedIn' className='grid h-14 w-14 place-items-center rounded-full bg-[var(--color-dark-300)] text-xl transition hover:bg-[var(--color-purple)]'><FaLinkedinIn /></a>
                  <a href='#' aria-label='Twitter' className='grid h-14 w-14 place-items-center rounded-full bg-[var(--color-dark-300)] text-xl transition hover:bg-[var(--color-purple)]'><FaTwitter /></a>
                  <a href='#' aria-label='Website' className='grid h-14 w-14 place-items-center rounded-full bg-[var(--color-dark-300)] text-xl transition hover:bg-[var(--color-purple)]'><FaGlobe /></a>
                </div>
              </div>
            </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Contact
