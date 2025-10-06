import { useEffect, useState } from 'react'
import GenericList from '@/pages/List'
import UserForm from '@/components/UserForm'
import { useUsers } from '@/store/users'

export default function UsersPage() {
  const { items, fetch, create, update, remove, loading, error } = useUsers()
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)

  useEffect(() => { fetch() }, [])

  const columns = [
    { key: 'username', label: 'Username' },
    { key: 'role', label: 'Role' },
  ]

  const actions = {
    onCreate: () => { setEditing(null); setOpen(true) },
    onEdit: (item) => { setEditing(item); setOpen(true) },
    onDelete: (item) => remove(item.id),
  }

  const handleSubmit = async (payload) => {
    if (editing?.id) {
      await update(payload)
    } else {
      await create(payload)
    }
    setOpen(false)
  }

  return (
    <div className="space-y-4">
      {error && (
        <div className="rounded bg-red-600/20 border border-red-500 px-3 py-2 text-red-200 text-sm">
          {error}
        </div>
      )}
      <GenericList
        title="Users"
        columns={columns}
        rows={items}
        onCreate={actions.onCreate}
        onEdit={actions.onEdit}
        onDelete={actions.onDelete}
        loading={loading}
      />

      {open && (
        <UserForm
          initial={editing}
          onSubmit={handleSubmit}
          onCancel={() => setOpen(false)}
          onDelete={(id) => { remove(id); setOpen(false) }}
        />
      )}
    </div>
  )
}