import { useState, useEffect } from 'react'
import GenericList from '@/pages/List.jsx'
import PortfolioForm from '@/components/PortfolioForm'
import { usePortfolio } from '@/store/portfolio'

export default function List() {
  const store = usePortfolio()
  const { items, loading } = store

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'work', label: 'Work' },
    { key: 'type', label: 'Type' },
    { key: 'date', label: 'Date' },
    { key: 'category_name', label: 'Category' },
  ]

  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => { store.fetch() }, [])

  return (
    <div className="space-y-4">
      <GenericList
        title="Portfolio"
        columns={columns}
        rows={items}
        loading={loading}
        onCreate={() => { setEditing(null); setShowForm(true) }}
        onEdit={(row) => { setEditing(row); setShowForm(true) }}
        onDelete={(row) => store.remove(row.id)}
      />

      {showForm && (
        <PortfolioForm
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