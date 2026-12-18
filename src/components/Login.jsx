import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()

    if (email === '' || password === '') {
      setError('Please fill in both fields')
      return
    }

    setError('')
    setLoading(true)
    const result = await login({ email, password })
    setLoading(false)

    if (!result.ok) {
      setError(result.error)
      return
    }
    navigate('/') // login done, go to home
  }

  return (
    <div className="login_page">
      <form className="login_card" onSubmit={handleSubmit}>
        <h2 className="login_title">Welcome back</h2>
        <p className="login_sub">Login to track promises made by your leaders</p>

        <label className="login_label" htmlFor="email">Email</label>
        <input
          id="email"
          className="login_input"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label className="login_label" htmlFor="password">Password</label>
        <input
          id="password"
          className="login_input"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="login_error">{error}</p>}

        <button className="login_btn" type="submit" disabled={loading}>
          {loading ? 'Please wait...' : 'Login'}
        </button>

        <p className="login_footer">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </form>
    </div>
  )
}

export default Login
