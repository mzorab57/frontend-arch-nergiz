import { useState, useEffect } from 'react'
import GenericList from '@/pages/List.jsx'
import ServiceForm from '@/components/ServiceForm'
import { useServices } from '@/store/services'

export default function List() {
  const store = useServices()
  const { items, loading } = store

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'description', label: 'Description' },
    { key: 'image', label: 'Image', render: (value) => {
      const base = import.meta.env.VITE_API_BASE_URL || 'https://nergizkhalid.com/api-nergiz'
      const src = typeof value === 'string' && value
        ? (value.startsWith('http') ? value : `${base}/${value}`)
        : null
      return src ? (
        <img src={src} alt="service" className="h-10 w-10 object-cover rounded" />
      ) : (
        <span className="text-gray-400">No image</span>
      )
    } },
  ]

  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => { store.fetch() }, [])

  return (
    <div className="space-y-4">
      <GenericList
        title="Services"
        columns={columns}
        rows={items}
        loading={loading}
        onCreate={() => { setEditing(null); setShowForm(true) }}
        onEdit={(row) => { setEditing(row); setShowForm(true) }}
        onDelete={(row) => store.remove(row.id)}
      />

      {showForm && (
        <ServiceForm
          initial={editing}
          onSubmit={(payload) => {
            editing ? store.update(payload) : store.create(payload)
            setShowForm(false)
          }}
          onCancel={() => setShowForm(false)}
          onDelete={(id) => { store.remove(id); setShowForm(false) }}
        />
      )}
    </div>
  )
}