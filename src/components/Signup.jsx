import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Signup() {
  const { signup } = useAuth()
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()

    if (fullName === '' || email === '' || password === '') {
      setError('Please fill in all fields')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setError('')
    setLoading(true)
    const result = await signup({ fullName, email, password })
    setLoading(false)

    if (!result.ok) {
      setError(result.error)
      return
    }

    if (result.needsConfirm) {
      setMessage('Account created! Check your email and click the confirmation link, then login.')
    } else {
      navigate('/') // already logged in
    }
  }

  return (
    <div className="login_page">
      <form className="login_card" onSubmit={handleSubmit}>
        <h2 className="login_title">Create account</h2>
        <p className="login_sub">Sign up to like or dislike promises and join the discussion</p>

        <label className="login_label" htmlFor="fullName">Full name</label>
        <input
          id="fullName"
          className="login_input"
          type="text"
          placeholder="Your name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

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
          placeholder="At least 6 characters"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="login_error">{error}</p>}
        {message && <p className="login_success">{message}</p>}

        <button className="login_btn" type="submit" disabled={loading}>
          {loading ? 'Please wait...' : 'Sign up'}
        </button>

        <p className="login_footer">
          Already have an account? <Link to="/logIn">Login</Link>
        </p>
      </form>
    </div>
  )
}

export default Signup
