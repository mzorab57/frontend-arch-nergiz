import { useEffect, useMemo, useState } from 'react'
import { usePortfolio } from '../../store/portfolio'
import { usePortfolioImages } from '../../store/portfolioImages'
import PortfolioImageForm from '../../components/PortfolioImageForm'
import { toast } from 'react-toastify'

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'https://nergizkhalid.com/api-nergiz'

export default function PortfolioImagesList() {
  const { items: portfolios, fetch: fetchPortfolios } = usePortfolio()
  const { items: images, fetch, create, update, remove, loading } = usePortfolioImages()

  const [search, setSearch] = useState('')
  const [selectedPortfolio, setSelectedPortfolio] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [editingItem, setEditingItem] = useState(null)

  useEffect(() => { fetchPortfolios() }, [])
  useEffect(() => {
    const pid = selectedPortfolio?.id
    if (pid) fetch({ portfolio_id: pid })
  }, [selectedPortfolio])

  const filteredPortfolios = useMemo(() => {
    const s = search.trim().toLowerCase()
    return portfolios.filter(p => (p.name || '').toLowerCase().includes(s))
  }, [portfolios, search])

  const handleCreate = async (payload) => {
    if (!payload.portfolio_id && selectedPortfolio?.id) payload.portfolio_id = selectedPortfolio.id
    await create(payload)
    setShowForm(false)
    const pid = selectedPortfolio?.id
    if (pid) fetch({ portfolio_id: pid })
  }

  const handleUpdate = async (payload) => {
    await update(payload)
    setShowForm(false)
    const pid = selectedPortfolio?.id
    if (pid) fetch({ portfolio_id: pid })
  }

  const handleDelete = async (id) => {
    if (!id) return
   
    try {
      await remove(Number(id))
      toast.success("Delete Image")
    } catch (err) {
      console.error(err)
      const msg = err?.response?.data?.error || 'ناتوانرێت وێنە بسڕدرێتەوە'
      toast.error(msg)
    } finally {
      setShowForm(false)
      const pid = selectedPortfolio?.id
      if (pid) {
        await fetch({ portfolio_id: pid })
      }
    }
  }

  const handleSetPrimary = async (id) => {
    if (!selectedPortfolio?.id) return
    const target = images.find((i) => i.id === id)
    if (!target) return
    const currentPrimary = images.find((i) => i.is_primary)
    if (currentPrimary?.id === id) return

    // Set selected image as primary
    await update({ id: target.id, portfolio_id: selectedPortfolio.id, image: target.image, is_primary: true })
    // Unset previous primary (if any)
    if (currentPrimary) {
      await update({ id: currentPrimary.id, portfolio_id: selectedPortfolio.id, image: currentPrimary.image, is_primary: false })
    }
    await fetch({ portfolio_id: selectedPortfolio.id })
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Product Images</h1>
        <button onClick={() => { setEditingItem(null); setShowForm(true) }} className="px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-500">+ Add Image</button>
      </div>

      <div className="bg-white rounded-lg border p-4 mb-6">
        <label className="block text-sm text-gray-700 mb-2">Select Product</label>
        <div className="flex items-center gap-2">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="search by name" className="flex-1 px-3 py-2 border rounded" />
          <button onClick={() => setSearch('')} className="px-3 py-2 border rounded">Clear</button>
        </div>
        <div className="mt-3">
          {search && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {filteredPortfolios.map((p) => (
                <button key={p.id} className={`text-left p-2 rounded border ${selectedPortfolio?.id === p.id ? 'border-blue-500 bg-blue-50' : 'hover:bg-gray-50'}`} onClick={() => setSelectedPortfolio(p)}>
                  <div className="font-medium">{p.name}</div>
                  <div className="text-xs text-gray-500">Type: {p.type}</div>
                </button>
              ))}
              {filteredPortfolios.length === 0 && (
                <div className="text-sm text-gray-500">No results</div>
              )}
            </div>
          )}
          {selectedPortfolio && (
            <div className="mt-2 text-sm text-gray-600">Selected: <span className="font-medium">{selectedPortfolio.name}</span></div>
          )}
        </div>
      </div>

      {/* 3-column image grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {images.map((img, idx) => (
          <div key={img.id} className="relative rounded-lg border overflow-hidden bg-white">
            {/* absolute actions */}
            <div className="absolute left-2 top-2 z-10 flex items-center gap-2">
              {img.is_primary ? (
                <span className="px-2 py-1 rounded bg-green-600 text-white text-xs">Primary</span>
              ) : null}
              <span className="px-2 py-1 rounded bg-gray-800 text-white text-xs">Order: {img.order ?? idx}</span>
            </div>
            <div className="absolute right-2 top-2 z-10 flex items-center gap-2">
              {!img.is_primary && (<></>
                // <button onClick={() => handleSetPrimary(img.id)} className="px-2 py-1 rounded bg-teal-600 text-white text-xs hover:bg-teal-500">Set Primary</button>
              )}
              {/* <button onClick={() => { setEditingItem(img); setShowForm(true) }} className="px-2 py-1 rounded bg-yellow-500 text-white text-xs hover:bg-yellow-400">Edit</button> */}
              <button onClick={() => handleDelete(img.id)} disabled={loading} className="px-2 py-1 rounded bg-red-600 text-white text-xs hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed">Delete</button>
            </div>

            {/* image */}
            <img src={img.image?.startsWith('http') ? img.image : `${API_BASE}/${img.image}`} alt={img.alt || ''} className="w-full h-64 object-contain bg-gray-100" />
          </div>
        ))}
        {!loading && images.length === 0 && selectedPortfolio?.id && (
          <div className="col-span-3 text-center text-gray-500">No images for this portfolio. Click "Add Image" to upload.</div>
        )}
      </div>

      {showForm && (
        <PortfolioImageForm
          initial={editingItem}
          selectedPortfolioId={selectedPortfolio?.id}
          onSubmit={editingItem ? handleUpdate : handleCreate}
          onCancel={() => setShowForm(false)}
          onDelete={(id) => handleDelete(id)}
        />
      )}
    </div>
  )
}