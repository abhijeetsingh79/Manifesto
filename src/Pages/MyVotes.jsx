import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { useVotes } from '../context/VotesContext'
import Promise from '../components/Promise'

// Page that shows only the promises the logged in user has voted on
function MyVotes() {
  const { user, loading } = useAuth()
  const { promises } = useData()
  const { myVotes } = useVotes()

  if (loading) return <div className="detail"><p>Loading...</p></div>

  if (!user) {
    return (
      <div className="detail">
        <p><Link to="/logIn">Login</Link> to see your votes.</p>
      </div>
    )
  }

  const liked = promises.filter((p) => myVotes[p.id] === 1)
  const disliked = promises.filter((p) => myVotes[p.id] === -1)

  return (
    <div className="detail">
      <h2 className="feed_heading">My Votes</h2>

      <h3>👍 Liked ({liked.length})</h3>
      <Promise statePromises={liked} />

      <h3>👎 Disliked ({disliked.length})</h3>
      <Promise statePromises={disliked} />
    </div>
  )
}

export default MyVotes
