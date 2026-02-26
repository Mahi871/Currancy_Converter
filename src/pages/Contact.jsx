import React, { useState } from 'react'
import { useTheme } from '../context/ThemeContext'

function Contact() {
  const { isDark } = useTheme()
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    // placeholder behavior - in a real app you'd POST to backend
    console.log('Contact form submitted', form)
    alert('Thanks — message received (demo)')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className={`py-12 px-4 transition-all duration-300 ${isDark ? 'bg-slate-900/5' : 'bg-white/0'}`}>
      <div className="max-w-2xl mx-auto">
        <h2 className={`text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>Contact Us</h2>

        <form onSubmit={handleSubmit} className={`space-y-4 p-6 rounded-lg ${isDark ? 'bg-slate-800/60' : 'bg-gray-50 border border-gray-200'}`}>
          <div>
            <label className={`block mb-1 ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>Name</label>
            <input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className={`w-full px-3 py-2 rounded ${isDark ? 'bg-slate-700 text-white' : 'bg-white text-slate-900 border border-gray-200'}`} />
          </div>

          <div>
            <label className={`block mb-1 ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>Email</label>
            <input value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} className={`w-full px-3 py-2 rounded ${isDark ? 'bg-slate-700 text-white' : 'bg-white text-slate-900 border border-gray-200'}`} />
          </div>

          <div>
            <label className={`block mb-1 ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>Message</label>
            <textarea value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} rows={5} className={`w-full px-3 py-2 rounded ${isDark ? 'bg-slate-700 text-white' : 'bg-white text-slate-900 border border-gray-200'}`} />
          </div>

          <div>
            <button type="submit" className={`px-4 py-2 rounded font-medium ${isDark ? 'bg-cyan-500 text-white' : 'bg-indigo-600 text-white'}`}>Send Message</button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default Contact
