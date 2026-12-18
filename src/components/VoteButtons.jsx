import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useVotes } from '../context/VotesContext'

// Like / dislike buttons for one promise (used on the card and on the detail page)
function VoteButtons({ promiseId }) {
  const { user } = useAuth()
  const { myVotes, vote, getCount } = useVotes()
  const navigate = useNavigate()
  const [error, setError] = useState('')

  const { likes, dislikes } = getCount(promiseId)
  const myVote = myVotes[promiseId] // 1, -1 or undefined

  function handleVote(value) {
    if (!user) {
      navigate('/logIn') // only logged in people can vote
      return
    }
    setError('')
    // the screen changes instantly; we only come back here if saving failed
    vote(promiseId, value).then((result) => {
      if (!result.ok) setError(result.error)
    })
  }

  return (
    <>
      <div className="promise_votes">
        <div className={`vote_group ${myVote === 1 ? 'active_like' : ''}`}>
          <button className="like_btn" aria-label="Like promise" onClick={() => handleVote(1)}>
            <i className="fa-solid fa-arrow-up"></i>
          </button>
          <span>{likes}</span>
        </div>

        <div className={`vote_group ${myVote === -1 ? 'active_dislike' : ''}`}>
          <button className="dislike_btn" aria-label="Dislike promise" onClick={() => handleVote(-1)}>
            <i className="fa-solid fa-arrow-down"></i>
          </button>
          <span>{dislikes}</span>
        </div>

        {!user && <small className="vote_hint">Login to vote</small>}
      </div>
      {error && <p className="login_error">{error}</p>}
    </>
  )
}

export default VoteButtons
