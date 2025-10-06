import { useState, useEffect } from 'react'

export default function ContactForm({ initial = null, onSubmit, onCancel, onDelete }) {
  const [address, setAddress] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')

  useEffect(() => {
    if (initial) {
      setAddress(initial.address || '')
      setEmail(initial.email || '')
      setPhone(initial.phone || '')
    } else {
      setAddress('')
      setEmail('')
      setPhone('')
    }
  }, [initial])

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = { address, email, phone }
    if (initial?.id) payload.id = initial.id
    onSubmit?.(payload)
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative z-10 w-full max-w-2xl mx-auto bg-gray-900 border border-gray-700 rounded-xl shadow-xl">
        <div className="px-4 py-3 border-b border-gray-700 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">{initial ? 'Edit Contact' : 'Create Contact'}</h3>
          <button onClick={onCancel} className="text-gray-400 hover:text-white">✕</button>
        </div>
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm text-gray-300 mb-1">Address</label>
              <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Address" className="w-full px-3 py-2 rounded bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-600" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full px-3 py-2 rounded bg-gray-800 border border-gray-700 text-white" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Phone</label>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" className="w-full px-3 py-2 rounded bg-gray-800 border border-gray-700 text-white" />
            </div>
          </div>
          <div className="flex flex-wrap gap-2 justify-end">
            {initial?.id && onDelete && (
              <button type="button" onClick={() => onDelete(initial.id)} className="px-3 py-2 rounded bg-red-600 hover:bg-red-500">Delete</button>
            )}
            <button type="button" onClick={onCancel} className="px-3 py-2 rounded bg-gray-700 hover:bg-gray-600">Cancel</button>
            <button type="submit" className="px-3 py-2 rounded bg-blue-600 hover:bg-blue-500">{initial ? 'Update' : 'Create'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}