import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { useVotes } from '../context/VotesContext'
import { summarize } from '../utils/helpers'

// Page with ALL states in one place
function StatesPage() {
  const { promises, chiefMinisters, loading, error } = useData()
  const { getCount } = useVotes()
  const [search, setSearch] = useState('')

  if (loading) return <div className="detail"><p>Loading states...</p></div>
  if (error) return <div className="detail"><p className="login_error">{error}</p></div>

  const shown = chiefMinisters.filter((cm) =>
    cm.state_name.toLowerCase().includes(search.toLowerCase()) ||
    cm.cm_name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="page_wide">
      <h2 className="feed_heading">All States & Union Territories</h2>
      <p className="page_sub">Choose a state to see what its government promised and vote on it.</p>

      <input
        className="login_input"
        type="text"
        placeholder="Search by state or Chief Minister..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="state_grid">
        {shown.map((cm) => {
          const list = promises.filter((p) => p.state_slug === cm.state_slug)
          const s = summarize(list, getCount)
          return (
            <Link key={cm.state_slug} to={`/state/${cm.state_slug}`} className="state_card">
              <h3>{cm.state_name}</h3>
              <p className="state_cm">{cm.cm_name} · {cm.party}</p>
              <div className="bar"><div className="bar_fill" style={{ width: `${s.percent}%` }}></div></div>
              <p className="state_numbers">
                {s.total} promises · {s.fulfilled} fulfilled · {s.broken} broken
              </p>
            </Link>
          )
        })}
      </div>

      {shown.length === 0 && <p>No state found.</p>}
    </div>
  )
}

export default StatesPage
