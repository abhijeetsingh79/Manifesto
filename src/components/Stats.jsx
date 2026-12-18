import React from 'react'

function Stats({pending, fulfilled, broken}) {
  return (
    <>
      <div className="stats">
        <div className="stat stat--progress">
          <span className="stat__value">{pending}</span>
          <span className="stat__label">Pending</span>
        </div>
        <div className="stat stat--fulfilled">
          <span className="stat__value">{fulfilled}</span>
          <span className="stat__label">Fulfilled</span>
        </div>
        <div className="stat stat--broken">
          <span className="stat__value">{broken}</span>
          <span className="stat__label">Broken</span>
        </div>
      </div>
    </>
  )
}

export default Stats
