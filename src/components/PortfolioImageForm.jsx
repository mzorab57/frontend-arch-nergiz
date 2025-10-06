import { useEffect, useState } from 'react'

export default function PortfolioImageForm({ initial = null, selectedPortfolioId, onSubmit, onCancel, onDelete }) {
  const [portfolio_id, setPortfolioId] = useState('')
  const [files, setFiles] = useState([])

  useEffect(() => {
    const pid = selectedPortfolioId ?? initial?.portfolio_id ?? ''
    setPortfolioId(pid)
    setFiles([])
  }, [initial, selectedPortfolioId])

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = { portfolio_id: portfolio_id ? Number(portfolio_id) : undefined }
    if (files.length > 1) {
      payload.images = files
      payload.primary_index = 0 // default first image as primary
    } else if (files.length === 1) {
      payload.image = files[0]
      payload.is_primary = true // single image default primary
    }
    if (initial?.id) payload.id = initial.id
    onSubmit?.(payload)
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative z-10 w-full max-w-2xl mx-auto bg-gray-900 border border-gray-700 rounded-xl shadow-xl">
        <div className="px-4 py-3 border-b border-gray-700 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">{initial ? 'Edit Portfolio Image' : 'Add Portfolio Image'}</h3>
          <button onClick={onCancel} className="text-gray-400 hover:text-white">✕</button>
        </div>
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
            <label className="block text-sm text-gray-300 mb-1">{initial ? 'Upload New Image' : 'Upload Image(s)'}</label>
            <input
              type="file"
              accept="image/*"
              multiple={!initial}
              onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
              className="w-full px-3 py-2 rounded bg-gray-800 border border-gray-700 text-white"
            />
            {!initial && (
              <p className="mt-1 text-xs text-gray-400">You can select multiple images. The first one will be set as Primary by default.</p>
            )}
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