import { useState } from 'react'

export default function LoginForm({ onSubmit }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit?.({ username, password })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm text-gray-300 mb-1">Username</label>
        <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter username" className="w-full px-3 py-2 rounded bg-gray-900 border border-gray-700 text-white" />
      </div>
      <div>
        <label className="block text-sm text-gray-300 mb-1">Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" className="w-full px-3 py-2 rounded bg-gray-900 border border-gray-700 text-white" />
      </div>
      <button type="submit" className="px-3 py-2 rounded bg-blue-600 hover:bg-blue-500 w-full">Login</button>
    </form>
  )
}