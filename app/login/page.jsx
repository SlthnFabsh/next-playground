'use client'

import { useState } from "react"

export default function LoginPage() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [errorPass, setErrorPass] = useState("")

  function handleUsernameChange(event) {
    const value = event.target.value
    setUsername(value)
  }

  function handlePasswordChange(event) {
    const value = event.target.value
    setPassword(value)
    setErrorPass(value.length < 6 ? "Password tidak bisa kurang dari 6 karakter" : "")
  }

  function handleSubmit() {
    if (password.length >= 6) {
      alert(`Username : ${username}\n Password : ${password}`)
    } else {
      alert("Gagal login. Harap isi password minimal 6 karakter.")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-300">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Login</h2>
        
        
        <div className="mb-4">
          <label htmlFor="username" className="block text-gray-700 mb-2">Username</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={handleUsernameChange}
            placeholder="Masukkan username"
            className={`w-full px-4 text-gray-700 py-2 border rounded focus:outline-none focus:ring-2 'border-red-500 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400'}`}
          />
        </div>


        <div className="mb-4">
          <label htmlFor="password" className="block text-gray-700 mb-2">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={handlePasswordChange}
            placeholder="Masukkan password"
            className={`w-full px-4 py-2 border text-gray-700 rounded focus:outline-none focus:ring-2 ${errorPass ? 'border-red-500 focus:ring-red-300' : 'border-gray-300 focus:ring-blue-400'}`}
          />
          {errorPass && <p className="text-red-500 text-sm mt-1">{errorPass}</p>}
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded"
        >
          Submit
        </button>
      </div>
    </div>
  )
}
