import { useForm } from 'react-hook-form'
import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { Mail, Phone, MapPin, Send, Clock, ExternalLink } from 'lucide-react'
import { portfolioApi } from '../services/api'

function useAvailability() {
  const [isAvailable, setIsAvailable] = useState(false)
  useEffect(() => {
    const check = () => {
      const hourIST = Number(
        new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', hour12: false })
      )
      setIsAvailable(hourIST >= 9 && hourIST < 18)
    }
    check()
    const t = setInterval(check, 60_000)
    return () => clearInterval(t)
  }, [])
  return isAvailable
}

export default function Contact({ profile }) {
  const [sending, setSending] = useState(false)
  const { register, handleSubmit, reset, formState: { errors } } = useForm()
  const isAvailable = useAvailability()

  const onSubmit = async (data) => {
    setSending(true)
    try {
      await portfolioApi.sendMessage(data)
      toast.success('Message sent! I\'ll get back to you soon.')
      reset()
    } catch {
      toast.error('Failed to send message. Please try again.')
    } finally {
      setSending(false)
    }
  }

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(profile?.location || 'India')}&output=embed&z=12`
  const mapLink = `https://www.google.com/maps/search/${encodeURIComponent(profile?.location || 'India')}`

  return (
    <section id="contact" className="py-12 md:py-14 bg-[#0d1117] scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-7 md:mb-8">
          <h2 className="section-title">Get In <span className="gradient-text">Touch</span></h2>
          <p className="section-subtitle">Have a project in mind? Let's work together!</p>
        </div>

        {/* Contact Info + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="card p-6">
              <h3 className="font-semibold text-white mb-4">Contact Information</h3>
              <div className="space-y-4">
                {profile?.email && (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail size={16} className="text-primary" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-gray-500">Email</p>
                      <a href={`mailto:${profile.email}`} className="text-sm text-white hover:text-primary transition-colors truncate block">{profile.email}</a>
                    </div>
                  </div>
                )}
                {profile?.phone && (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone size={16} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Phone</p>
                      <a href={`tel:${profile.phone}`} className="text-sm text-white hover:text-primary transition-colors">{profile.phone}</a>
                    </div>
                  </div>
                )}
                {profile?.location && (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin size={16} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Location</p>
                      <p className="text-sm text-white">{profile.location}</p>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock size={16} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Working Hours</p>
                    <p className="text-sm text-white">Mon–Fri, 9:00 AM – 6:00 PM IST</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Live availability */}
            <div className={`card p-4 border transition-colors ${isAvailable ? 'border-green-500/20' : 'border-gray-700/30'}`}>
              <div className="flex items-center gap-2 mb-1">
                <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${isAvailable ? 'bg-green-400 animate-pulse' : 'bg-gray-500'}`} />
                <p className={`text-sm font-medium ${isAvailable ? 'text-green-400' : 'text-gray-400'}`}>
                  {isAvailable ? 'Available Right Now' : 'Currently Away'}
                </p>
              </div>
              <p className="text-xs text-gray-500 ml-4">
                {isAvailable
                  ? 'Open to new opportunities · feel free to message'
                  : 'Available Mon–Fri between 9AM–6PM IST'}
              </p>
            </div>
          </div>

          {/* Message Form */}
          <div className="lg:col-span-3 card p-6">
            <h3 className="font-semibold text-white mb-5">Send Me a Message</h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Your Name *</label>
                  <input
                    {...register('name', { required: 'Name is required' })}
                    className="w-full bg-[#0a0f1a] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-primary text-sm transition-colors"
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Your Email *</label>
                  <input
                    {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' } })}
                    type="email"
                    className="w-full bg-[#0a0f1a] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-primary text-sm transition-colors"
                    placeholder="john@example.com"
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Subject</label>
                <input
                  {...register('subject')}
                  className="w-full bg-[#0a0f1a] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-primary text-sm transition-colors"
                  placeholder="Project Inquiry"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Message *</label>
                <textarea
                  {...register('message', { required: 'Message is required' })}
                  rows={4}
                  className="w-full bg-[#0a0f1a] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-primary text-sm transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
                {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
              </div>
              <button type="submit" disabled={sending} className="btn-primary w-full justify-center py-3">
                {sending ? 'Sending...' : <><Send size={16} /> Send Message</>}
              </button>
            </form>
          </div>
        </div>

        {/* Google Maps */}
        <div className="mt-6 card overflow-hidden">
          <div className="flex items-center justify-between px-5 py-3 border-b border-white/5 flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <MapPin size={15} className="text-primary" />
              <span className="text-sm font-semibold text-white">My Location</span>
              {profile?.location && (
                <span className="text-xs text-gray-400 hidden sm:inline">— {profile.location}</span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <div className={`flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full border ${
                isAvailable
                  ? 'bg-green-500/10 border-green-500/20 text-green-400'
                  : 'bg-gray-800/60 border-gray-700/40 text-gray-500'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${isAvailable ? 'bg-green-400 animate-pulse' : 'bg-gray-500'}`} />
                {isAvailable ? 'Available Now · 9AM–6PM IST' : 'Away · Available 9AM–6PM IST'}
              </div>
              <a
                href={mapLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-xs text-primary hover:underline flex-shrink-0"
              >
                <ExternalLink size={11} />
                Open in Maps
              </a>
            </div>
          </div>

          <div className="relative h-64 sm:h-80">
            <iframe
              title="Location Map"
              src={mapSrc}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="px-5 py-3 border-t border-white/5 flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <Clock size={12} className="text-primary/60" />
              <span>Mon–Fri &nbsp;·&nbsp; 9:00 AM – 6:00 PM IST</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <span className={`w-1.5 h-1.5 rounded-full ${isAvailable ? 'bg-green-400' : 'bg-gray-500'}`} />
              <span>{isAvailable ? 'Currently within working hours' : 'Currently outside working hours'}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
