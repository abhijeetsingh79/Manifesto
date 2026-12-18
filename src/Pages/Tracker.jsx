import React from 'react'
import { Link } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { useVotes } from '../context/VotesContext'
import { summarize } from '../utils/helpers'

// Leaderboard: which state governments are doing best, and the most liked promises
function Tracker() {
  const { promises, chiefMinisters, loading } = useData()
  const { getCount } = useVotes()

  if (loading) return <div className="detail"><p>Loading...</p></div>

  const rows = chiefMinisters
    .map((cm) => ({ cm, s: summarize(promises.filter((p) => p.state_slug === cm.state_slug), getCount) }))
    .sort((x, y) => y.s.percent - x.s.percent || y.s.fulfilled - x.s.fulfilled || y.s.likes - x.s.likes)

  const topPromises = promises
    .map((p) => ({ p, c: getCount(p.id) }))
    .filter((x) => x.c.likes > 0)
    .sort((x, y) => (y.c.likes - y.c.dislikes) - (x.c.likes - x.c.dislikes))
    .slice(0, 5)

  const totalVotes = rows.reduce((sum, r) => sum + r.s.likes + r.s.dislikes, 0)

  return (
    <div className="page_wide">
      <h2 className="feed_heading">Promise Tracker</h2>
      <p className="page_sub">States ranked by the share of promises the public says were fulfilled. Total votes so far: {totalVotes}</p>

      <div className="compare_table_wrap">
        <table className="compare_table">
          <thead>
            <tr><th>#</th><th>State</th><th>Chief Minister</th><th>Fulfilled</th><th>Broken</th><th>Pending</th><th>Score</th></tr>
          </thead>
          <tbody>
            {rows.map(({ cm, s }, i) => (
              <tr key={cm.state_slug}>
                <td>{i + 1}</td>
                <td><Link to={`/state/${cm.state_slug}`}>{cm.state_name}</Link></td>
                <td>{cm.cm_name} ({cm.party})</td>
                <td>{s.fulfilled}</td>
                <td>{s.broken}</td>
                <td>{s.pending}</td>
                <td><b>{s.percent}%</b></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className="compare_heading">Most appreciated promises</h3>
      {topPromises.length === 0 ? (
        <p className="page_sub">No votes yet. Be the first to vote!</p>
      ) : (
        topPromises.map(({ p, c }) => (
          <Link key={p.id} to={`/promise/${p.id}`} className="top_promise">
            <span>{p.title}</span>
            <small>{p.party} · 👍 {c.likes} 👎 {c.dislikes}</small>
          </Link>
        ))
      )}
    </div>
  )
}

export default Tracker
