import { useState, useEffect } from 'react'

export default function CategoryForm({ initial = null, onSubmit, onCancel, onDelete }) {
  const [name, setName] = useState('')

  useEffect(() => {
    if (initial) {
      setName(initial.name || '')
    } else {
      setName('')
    }
  }, [initial])

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = { name }
    if (initial?.id) payload.id = initial.id
    onSubmit?.(payload)
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative z-10 w-full max-w-md mx-auto bg-gray-900 border border-gray-700 rounded-xl shadow-xl">
        <div className="px-4 py-3 border-b border-gray-700 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">{initial ? 'Edit Category' : 'Create Category'}</h3>
          <button onClick={onCancel} className="text-gray-400 hover:text-white">✕</button>
        </div>
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
            <label className="block text-sm text-gray-300 mb-1">Category Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Architecture"
              className="w-full px-3 py-2 rounded bg-gray-800 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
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