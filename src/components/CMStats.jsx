import React from 'react'

// cm = one row from the chief_ministers table
function CMStats({ cm }) {
  return (
    <>
      <div className="cm">
        <div className="cm__main">
          <span className="cm__label">Chief Minister</span>
          <span className="cm__name">{cm.cm_name}</span>
        </div>

        <div className="cm__seats">
          <div className="cm__seat">
            <span className="cm__seat-value">{cm.party}</span>
            <span className="cm__label">Party</span>
          </div>
          <div className="cm__seat">
            <span className="cm__seat-value">{cm.total_seats}</span>
            <span className="cm__label">Total Seats</span>
          </div>
          <div className="cm__seat">
            <span className="cm__seat-value">{cm.majority_mark}</span>
            <span className="cm__label">Majority Mark</span>
          </div>
        </div>
      </div>
    </>
  )
}

export default CMStats
