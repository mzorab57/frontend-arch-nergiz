import { useState, useEffect } from 'react'
import { useCategories } from '@/store/categories'

export default function PortfolioForm({ initial = null, onSubmit, onCancel, onDelete }) {
  const [name, setName] = useState('')
  const [work, setWork] = useState('')
  const [type, setType] = useState('interior')
  const [description, setDescription] = useState('')
  const [date, setDate] = useState('')
  const [category_id, setCategoryId] = useState('')
  const cats = useCategories()

  useEffect(() => {
    if (initial) {
      setName(initial.name || '')
      setWork(initial.work || '')
      setType(initial.type || 'interior')
      setDescription(initial.description || '')
      setDate(initial.date || '')
      setCategoryId(initial.category_id || '')
    } else {
      setName('')
      setWork('')
      setType('interior')
      setDescription('')
      setDate('')
      setCategoryId('')
    }
  }, [initial])

  useEffect(() => {
    cats.fetch()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = { name, work, type, description, date, category_id: category_id ? Number(category_id) : null }
    if (initial?.id) payload.id = initial.id
    onSubmit?.(payload)
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative z-10 w-full max-w-2xl mx-auto bg-gray-900 border border-gray-700 rounded-xl shadow-xl">
        <div className="px-4 py-3 border-b border-gray-700 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">{initial ? 'Edit Portfolio' : 'Create Portfolio'}</h3>
          <button onClick={onCancel} className="text-gray-400 hover:text-white">✕</button>
        </div>
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Portfolio name" className="w-full px-3 py-2 rounded bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-600" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Work</label>
              <input value={work} onChange={(e) => setWork(e.target.value)} placeholder="Work title" className="w-full px-3 py-2 rounded bg-gray-800 border border-gray-700 text-white" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Type</label>
              <select value={type} onChange={(e) => setType(e.target.value)} className="w-full px-3 py-2 rounded bg-gray-800 border border-gray-700 text-white">
                <option value="interior">Interior</option>
                <option value="exterior">Exterior</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Date</label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-3 py-2 rounded bg-gray-800 border border-gray-700 text-white" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Category</label>
              <select value={category_id} onChange={(e) => setCategoryId(e.target.value)} className="w-full px-3 py-2 rounded bg-gray-800 border border-gray-700 text-white">
                <option value="">Select category</option>
                {(cats.items || []).map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1">Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Project description" className="w-full px-3 py-2 rounded bg-gray-800 border border-gray-700 text-white" />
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