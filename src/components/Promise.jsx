import React from 'react'
import { Link } from 'react-router-dom'
import VoteButtons from './VoteButtons'
import { useVotes } from '../context/VotesContext'
import { getStatus } from '../utils/helpers'

function Promise({statePromises}) {
  const { getCount } = useVotes()

  return (
    <>
      <div className="promise_list">
        {statePromises.length==0 ?
          (<div>
            <p>No Promise find yet!</p>
          </div>)
          :
          (statePromises.map((p) => {
            const { likes, dislikes } = getCount(p.id)
            const status = getStatus(likes, dislikes)  // decided by public votes

            return (
            <div key={p.id} className="promise_card">
                <Link to={`/promise/${p.id}`} className="promise_link">
                  <h3 className="promise_title">{p.title}</h3>
                </Link>
                <div className="promise_meta">
                  <span className="promise_party">{p.party}</span>
                  <span className={`promise_status status_${status}`}>{status}</span>
                </div>

              <VoteButtons promiseId={p.id} />

            </div>
          )}))
        }
      </div>
    </>
  )
}

export default Promise
