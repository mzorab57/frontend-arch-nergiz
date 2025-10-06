import { useState, useEffect } from 'react'
import GenericList from '@/pages/List.jsx'
import CategoryForm from '@/components/CategoryForm'
import { useCategories } from '@/store/categories'

export default function List() {
  const store = useCategories()
  const { items, loading } = store

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
  ]

  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => { store.fetch() }, [])

  return (
    <div className="space-y-4">
      <GenericList
        title="Categories"
        columns={columns}
        rows={items}
        loading={loading}
        onCreate={() => { setEditing(null); setShowForm(true) }}
        onEdit={(row) => { setEditing(row); setShowForm(true) }}
        onDelete={(row) => store.remove(row.id)}
      />

      {showForm && (
        <CategoryForm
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