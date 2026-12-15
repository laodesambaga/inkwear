import { useState } from 'react'
import { MessageCircle, Mail, Clock, CheckCircle2 } from 'lucide-react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import Field, { inputCls } from '../components/Field'
import InstagramIcon from '../components/InstagramIcon'
import type { ContactMessage } from '../types'

export default function Contact() {
  const [messages, setMessages] = useLocalStorage<ContactMessage[]>('inkwear-messages', [])
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)   // sudah pernah menekan Kirim?
  const [sent, setSent] = useState(false)             // pesan berhasil terkirim?

  const errors = {
    name: form.name.trim().length < 3 ? 'Nama minimal 3 huruf' : '',
    email: /^\S+@\S+\.\S+$/.test(form.email) ? '' : 'Format email tidak valid',
    message: form.message.trim().length < 10 ? 'Pesan minimal 10 karakter' : '',
  }
  const hasError = Object.values(errors).some(Boolean)

  const send = () => {
    setSubmitted(true)
    if (hasError) return
    setMessages([
      { id: `m-${Date.now()}`, name: form.name.trim(), email: form.email.trim(),
        message: form.message.trim(), createdAt: new Date().toISOString() },
      ...messages,
    ])
    setForm({ name: '', email: '', message: '' })   // kosongkan form
    setSubmitted(false)
    setSent(true)
  }

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => {
    setSent(false)
    setForm({ ...form, [k]: e.target.value })
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-4xl font-bold">Contact</h1>
      <p className="mt-1 text-steel">Ada pertanyaan soal pesanan atau desain? Hubungi kami.</p>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <div className="space-y-4">
          <a href="https://wa.me/6285885208059?text=Halo%20INKWEAR%2C%20saya%20mau%20tanya%20soal%20custom%20order"
            target="_blank" rel="noreferrer"
            className="flex items-center gap-3 border border-smoke bg-white p-4 transition hover:border-ink hover:bg-volt/20">
            <MessageCircle /> <div><p className="font-bold">WhatsApp</p><p className="text-sm text-steel">0858-8520-8059 (klik untuk chat)</p></div>
          </a>
          <a href="https://instagram.com/inkwear_id" target="_blank" rel="noreferrer"
            className="flex items-center gap-3 border border-smoke bg-white p-4 transition hover:border-ink hover:bg-volt/20">
            <InstagramIcon /> <div><p className="font-bold">Instagram</p><p className="text-sm text-steel">@inkwear_id</p></div>
          </a>
          <a href="mailto:halo@inkwear.id"
            className="flex items-center gap-3 border border-smoke bg-white p-4 transition hover:border-ink hover:bg-volt/20">
            <Mail /> <div><p className="font-bold">Email</p><p className="text-sm text-steel">halo@inkwear.id</p></div>
          </a>
          <div className="flex items-start gap-3 border border-smoke bg-white p-4">
            <Clock />
            <div>
              <p className="font-bold">Jam Operasional</p>
              <p className="text-sm text-steel">Senin - Jumat: 09.00 - 17.00 WIB</p>
              <p className="text-sm text-steel">Sabtu: 09.00 - 14.00 WIB</p>
              <p className="text-sm text-steel">Minggu & tanggal merah: libur</p>
            </div>
          </div>
        </div>

        <div className="space-y-4 border border-ink bg-white p-6">
          <h2 className="font-display text-xl font-bold">Kirim Pesan</h2>
          {sent && (
            <p className="flex items-center gap-2 bg-volt/30 p-3 text-sm">
              <CheckCircle2 size={18} /> Pesanmu sudah kami terima. Terima kasih!
            </p>
          )}
          <Field label="Nama" error={submitted ? errors.name : ''}>
            <input value={form.name} onChange={set('name')} className={inputCls} />
          </Field>
          <Field label="Email" error={submitted ? errors.email : ''}>
            <input type="email" value={form.email} onChange={set('email')} className={inputCls} />
          </Field>
          <Field label="Pesan" error={submitted ? errors.message : ''}>
            <textarea value={form.message} onChange={set('message')} rows={5} className={inputCls} />
          </Field>
          <button onClick={send}
            className="w-full bg-ink py-4 font-display font-bold text-paper transition hover:bg-volt hover:text-ink">
            Kirim Pesan
          </button>
        </div>
      </div>
    </main>
  )
}   