import { useState, useEffect } from 'react'
import GenericList from '@/pages/List.jsx'
import ContactForm from '@/components/ContactForm'
import { useContacts } from '@/store/contacts'

export default function List() {
  const store = useContacts()
  const { items, loading } = store

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'address', label: 'Address' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
  ]

  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => { store.fetch() }, [])

  return (
    <div className="space-y-4">
      <GenericList
        title="Contacts"
        columns={columns}
        rows={items}
        loading={loading}
        onCreate={() => { setEditing(null); setShowForm(true) }}
        onEdit={(row) => { setEditing(row); setShowForm(true) }}
        onDelete={(row) => store.remove(row.id)}
      />

      {showForm && (
        <ContactForm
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