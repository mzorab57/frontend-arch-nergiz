import { useState, useEffect } from 'react'

export default function UserForm({ initial = null, onSubmit, onCancel, onDelete }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('admin')
  const [err, setErr] = useState('')

  useEffect(() => {
    if (initial) {
      setUsername(initial.username || '')
      setPassword('') // don't prefill password
      setRole(initial.role || 'admin')
      setErr('')
    } else {
      setUsername('')
      setPassword('')
      setRole('admin')
      setErr('')
    }
  }, [initial])

  const handleSubmit = (e) => {
    e.preventDefault()

    const uname = username.trim()
    if (!uname) {
      setErr('Username is required')
      return
    }
    if (uname.length < 3) {
      setErr('Username must be at least 3 characters long')
      return
    }

    // For create, password is required; for update it's optional
    if (!initial && !password) {
      setErr('Password is required for creating a user')
      return
    }
    if (password && password.length < 6) {
      setErr('Password must be at least 6 characters long')
      return
    }

    const payload = { username: uname, role }
    if (password) payload.password = password
    if (initial?.id) payload.id = initial.id

    setErr('')
    onSubmit?.(payload)
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative z-10 w-full max-w-2xl mx-auto bg-gray-900 border border-gray-700 rounded-xl shadow-xl">
        <div className="px-4 py-3 border-b border-gray-700 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">{initial ? 'Edit User' : 'Create User'}</h3>
          <button onClick={onCancel} className="text-gray-400 hover:text-white">✕</button>
        </div>
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {err && (
            <div className="rounded bg-red-600/20 border border-red-500 px-3 py-2 text-red-200 text-sm">{err}</div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Username</label>
              <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" className="w-full px-3 py-2 rounded bg-gray-800 border border-gray-700 text-white" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Password {initial ? '(leave blank to keep)' : ''}</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full px-3 py-2 rounded bg-gray-800 border border-gray-700 text-white" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Role</label>
              <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full px-3 py-2 rounded bg-gray-800 border border-gray-700 text-white">
                <option value="admin">Admin</option>
                <option value="user">User</option>
              </select>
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