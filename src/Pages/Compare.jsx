import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { useVotes } from '../context/VotesContext'
import { getStatus, summarize } from '../utils/helpers'

// Compare two Chief Ministers: who fulfilled more promises (decided by public votes)
function Compare() {
  const { promises, chiefMinisters, loading } = useData()
  const { getCount } = useVotes()
  const [slugA, setSlugA] = useState('punjab')
  const [slugB, setSlugB] = useState('haryana')

  if (loading) return <div className="detail"><p>Loading...</p></div>

  const cmA = chiefMinisters.find((c) => c.state_slug === slugA) || chiefMinisters[0]
  const cmB = chiefMinisters.find((c) => c.state_slug === slugB) || chiefMinisters[1]
  if (!cmA || !cmB) return <div className="detail"><p>Not enough data to compare.</p></div>

  const listA = promises.filter((p) => p.state_slug === cmA.state_slug)
  const listB = promises.filter((p) => p.state_slug === cmB.state_slug)
  const a = summarize(listA, getCount)
  const b = summarize(listB, getCount)

  // winner = higher % of fulfilled promises
  let winner = 'tie'
  if (a.percent > b.percent) winner = 'a'
  else if (b.percent > a.percent) winner = 'b'
  const noVotes = a.fulfilled === 0 && b.fulfilled === 0

  // fulfilled count for each category
  const categories = [...new Set([...listA, ...listB].map((p) => p.category))].sort()
  function fulfilledIn(list, category) {
    const inCategory = list.filter((p) => p.category === category)
    const done = inCategory.filter((p) => {
      const c = getCount(p.id)
      return getStatus(c.likes, c.dislikes) === 'fulfilled'
    })
    return { done: done.length, total: inCategory.length }
  }

  function Side({ cm, s, isWinner }) {
    return (
      <div className={`compare_card ${isWinner ? 'compare_winner' : ''}`}>
        {isWinner && <span className="compare_badge">🏆 Leading</span>}
        <h3>{cm.cm_name}</h3>
        <p className="state_cm">{cm.state_name} · {cm.party}</p>

        <p className="compare_big">{s.percent}%</p>
        <p className="state_cm">promises fulfilled</p>
        <div className="bar"><div className="bar_fill" style={{ width: `${s.percent}%` }}></div></div>

        <div className="compare_numbers">
          <div><b>{s.fulfilled}</b><span>Fulfilled</span></div>
          <div><b>{s.broken}</b><span>Broken</span></div>
          <div><b>{s.pending}</b><span>Pending</span></div>
        </div>
        <p className="state_numbers">👍 {s.likes} likes · 👎 {s.dislikes} dislikes in total</p>
        <Link to={`/state/${cm.state_slug}`} className="compare_link">See all promises →</Link>
      </div>
    )
  }

  function options() {
    return chiefMinisters.map((c) => (
      <option key={c.state_slug} value={c.state_slug}>
        {c.cm_name} - {c.state_name} ({c.party})
      </option>
    ))
  }

  return (
    <div className="page_wide">
      <h2 className="feed_heading">Compare Chief Ministers</h2>
      <p className="page_sub">Pick two Chief Ministers and see who has fulfilled more promises, according to public votes.</p>

      <div className="compare_pick">
        <select className="login_input" value={cmA.state_slug} onChange={(e) => setSlugA(e.target.value)}>{options()}</select>
        <span className="compare_vs">VS</span>
        <select className="login_input" value={cmB.state_slug} onChange={(e) => setSlugB(e.target.value)}>{options()}</select>
      </div>

      {cmA.state_slug === cmB.state_slug && <p className="login_error">Please choose two different Chief Ministers.</p>}

      <div className="compare_result">
        {winner === 'tie' ? (
          <p>{noVotes ? "No promise is marked fulfilled yet - vote on promises to see a result!" : "It's a tie right now."}</p>
        ) : (
          <p>
            <b>{winner === 'a' ? cmA.cm_name : cmB.cm_name}</b> has fulfilled more promises
            ({winner === 'a' ? a.percent : b.percent}% vs {winner === 'a' ? b.percent : a.percent}%).
          </p>
        )}
      </div>

      <div className="compare_grid">
        <Side cm={cmA} s={a} isWinner={winner === 'a'} />
        <Side cm={cmB} s={b} isWinner={winner === 'b'} />
      </div>

      <h3 className="compare_heading">Category by category (fulfilled)</h3>
      <div className="compare_table_wrap">
        <table className="compare_table">
          <thead>
            <tr><th>Category</th><th>{cmA.cm_name}</th><th>{cmB.cm_name}</th></tr>
          </thead>
          <tbody>
            {categories.map((cat) => {
              const x = fulfilledIn(listA, cat)
              const y = fulfilledIn(listB, cat)
              return (
                <tr key={cat}>
                  <td>{cat}</td>
                  <td className={x.done > y.done ? 'cell_win' : ''}>{x.total ? `${x.done} / ${x.total}` : '-'}</td>
                  <td className={y.done > x.done ? 'cell_win' : ''}>{y.total ? `${y.done} / ${y.total}` : '-'}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Compare
