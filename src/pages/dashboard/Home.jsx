import React from 'react'

const Home = () => {
  return (
    <div>
         {/* Welcome Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 p-8 text-white shadow-2xl">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative">
          <h1 className="text-3xl font-bold mb-2">Welcome to Admin Dashboard</h1>
          <p className="text-blue-100 text-lg">Manage your e-commerce platform with ease</p>
        </div>
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10"></div>
        <div className="absolute -right-4 -bottom-4 h-20 w-20 rounded-full bg-white/5"></div>
      </div>
    </div>
  )
}

export default Home