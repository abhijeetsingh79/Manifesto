import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { useVotes } from '../context/VotesContext'
import { getStatus } from '../utils/helpers'
import VoteButtons from '../components/VoteButtons'
import Comments from '../components/Comments'

function PromiseDetail() {
  const { id } = useParams()
  const { promises, chiefMinisters, loading } = useData()
  const { getCount } = useVotes()

  if (loading) return <div className="detail"><p>Loading...</p></div>

  const p = promises.find((item) => item.id === Number(id))

  if (!p) {
    return (
      <div className="detail">
        <p>Promise not found.</p>
        <Link to="/states">Back to states</Link>
      </div>
    )
  }

  const cm = chiefMinisters.find((c) => c.state_slug === p.state_slug)
  const { likes, dislikes } = getCount(p.id)
  const status = getStatus(likes, dislikes)

  return (
    <div className="detail">
      <Link to={`/state/${p.state_slug}`} className="detail_back">← Back to {cm ? cm.state_name : 'state'}</Link>

      <div className="promise_card">
        <h2 className="promise_title">{p.title}</h2>

        <div className="promise_meta">
          <span className="promise_party">{p.party} · {p.leader}</span>
          <span className={`promise_status status_${status}`}>{status}</span>
        </div>

        <p className="detail_info">Category: {p.category}</p>

        {p.source_type === 'manifesto' && p.source_link ? (
          <p className="detail_info">
            Source: manifesto, page {p.source_page} ·{' '}
            <a href={p.source_link} target="_blank" rel="noreferrer">View document</a>
          </p>
        ) : (
          <p className="detail_info">Sample promise - source not verified yet.</p>
        )}

        <p className="detail_info">
          Status is decided by public votes: more likes = fulfilled, more dislikes = broken, equal = pending.
        </p>

        <VoteButtons promiseId={p.id} />
      </div>

      <Comments promiseId={p.id} />
    </div>
  )
}

export default PromiseDetail
