import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MessageSquare, Phone, MapPin, CheckCircle, Send } from 'lucide-react'

const ContactPage: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState<Partial<typeof form>>({})
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const validate = () => {
    const newErrors: Partial<typeof form> = {}
    if (!form.name.trim()) newErrors.name = 'Name is required'
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Valid email required'
    if (!form.subject.trim()) newErrors.subject = 'Subject is required'
    if (!form.message.trim() || form.message.length < 20) newErrors.message = 'Message must be at least 20 characters'
    return newErrors
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length) { setErrors(newErrors); return }
    setIsLoading(true)
    setTimeout(() => { setIsLoading(false); setSubmitted(true) }, 1500)
  }

  const contacts = [
    { icon: Mail, label: 'Email', value: 'hello@nftrix.io', href: 'mailto:hello@nftrix.io' },
    { icon: MessageSquare, label: 'Discord', value: 'discord.gg/nftrix', href: '#' },
    { icon: Phone, label: 'Support', value: '24/7 Live Chat', href: '#' },
    { icon: MapPin, label: 'Location', value: 'San Francisco, CA', href: '#' },
  ]

  return (
    <div className="container mx-auto px-4 lg:px-8 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <div className="section-tag mx-auto">
            <Mail size={14} />
            Contact Us
          </div>
          <h1 className="text-4xl sm:text-5xl font-black font-display text-white mt-3 mb-4">
            Get in <span className="text-gradient-purple-cyan">Touch</span>
          </h1>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Have questions, feedback, or want to collaborate? We're here to help.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact info */}
          <div className="space-y-4">
            {contacts.map(({ icon: Icon, label, value, href }) => (
              <a key={label} href={href} className="card card-hover flex items-center gap-4 p-5">
                <div className="w-11 h-11 rounded-xl bg-primary-600/20 flex items-center justify-center flex-shrink-0">
                  <Icon size={20} className="text-primary-400" />
                </div>
                <div>
                  <p className="text-white/40 text-xs mb-0.5">{label}</p>
                  <p className="text-white font-semibold text-sm">{value}</p>
                </div>
              </a>
            ))}

            <div className="card p-5 mt-6">
              <h4 className="text-white font-bold mb-3">Office Hours</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between"><span className="text-white/50">Mon–Fri</span><span className="text-white">9am – 6pm PST</span></div>
                <div className="flex justify-between"><span className="text-white/50">Sat</span><span className="text-white">10am – 4pm PST</span></div>
                <div className="flex justify-between"><span className="text-white/50">Sun</span><span className="text-white">Closed</span></div>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="card p-10 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} className="text-green-400" />
                </div>
                <h3 className="text-white font-bold text-2xl mb-2">Message Sent!</h3>
                <p className="text-white/50">We'll get back to you within 24 hours.</p>
                <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }) }} className="btn-primary mt-6">Send Another</button>
              </motion.div>
            ) : (
              <div className="card p-6 lg:p-8">
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {[
                      { field: 'name', label: 'Full Name', placeholder: 'Your name', type: 'text' },
                      { field: 'email', label: 'Email Address', placeholder: 'you@email.com', type: 'email' },
                    ].map(({ field, label, placeholder, type }) => (
                      <div key={field}>
                        <label className="text-white/70 text-sm font-medium block mb-2">{label}</label>
                        <input
                          type={type}
                          placeholder={placeholder}
                          value={form[field as keyof typeof form]}
                          onChange={e => { setForm(f => ({ ...f, [field]: e.target.value })); setErrors(er => ({ ...er, [field]: '' })) }}
                          className={`input-field ${errors[field as keyof typeof errors] ? 'border-red-500 focus:border-red-500' : ''}`}
                        />
                        {errors[field as keyof typeof errors] && (
                          <p className="text-red-400 text-xs mt-1">{errors[field as keyof typeof errors]}</p>
                        )}
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className="text-white/70 text-sm font-medium block mb-2">Subject</label>
                    <input
                      type="text"
                      placeholder="How can we help?"
                      value={form.subject}
                      onChange={e => { setForm(f => ({ ...f, subject: e.target.value })); setErrors(er => ({ ...er, subject: '' })) }}
                      className={`input-field ${errors.subject ? 'border-red-500' : ''}`}
                    />
                    {errors.subject && <p className="text-red-400 text-xs mt-1">{errors.subject}</p>}
                  </div>

                  <div>
                    <label className="text-white/70 text-sm font-medium block mb-2">Message</label>
                    <textarea
                      rows={5}
                      placeholder="Tell us more about your inquiry..."
                      value={form.message}
                      onChange={e => { setForm(f => ({ ...f, message: e.target.value })); setErrors(er => ({ ...er, message: '' })) }}
                      className={`input-field resize-none ${errors.message ? 'border-red-500' : ''}`}
                    />
                    <div className="flex justify-between items-center mt-1">
                      {errors.message ? <p className="text-red-400 text-xs">{errors.message}</p> : <span />}
                      <p className="text-white/30 text-xs">{form.message.length}/500</p>
                    </div>
                  </div>

                  <button type="submit" className="btn-primary w-full py-4 text-base" disabled={isLoading}>
                    {isLoading ? (
                      <><span className="animate-spin">⟳</span> Sending...</>
                    ) : (
                      <><Send size={16} /> Send Message</>
                    )}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactPage
