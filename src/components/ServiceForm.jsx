import { useState, useEffect } from 'react'

export default function ServiceForm({ initial = null, onSubmit, onCancel, onDelete }) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState(null)

  useEffect(() => {
    if (initial) {
      setName(initial.name || '')
      setDescription(initial.description || '')
      setImage(null)
    } else {
      setName('')
      setDescription('')
      setImage(null)
    }
  }, [initial])

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = { name, description }
    if (image) {
      payload.image = image
    } else if (initial?.image) {
      // Keep existing image path if user didn't upload a new image
      payload.image = initial.image
    }
    if (initial?.id) payload.id = initial.id
    onSubmit?.(payload)
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative z-10 w-full max-w-2xl mx-auto bg-gray-900 border border-gray-700 rounded-xl shadow-xl">
        <div className="px-4 py-3 border-b border-gray-700 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">{initial ? 'Edit Service' : 'Create Service'}</h3>
          <button onClick={onCancel} className="text-gray-400 hover:text-white">✕</button>
        </div>
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Service name" className="w-full px-3 py-2 rounded bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-600" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-gray-300 mb-1">Description</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Service description" className="w-full px-3 py-2 rounded bg-gray-800 border border-gray-700 text-white" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-gray-300 mb-1">Image</label>
              <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0] ?? null)} className="w-full px-3 py-2 rounded bg-gray-800 border border-gray-700 text-white" />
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