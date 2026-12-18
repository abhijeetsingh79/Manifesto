import React from 'react'
import { Link } from 'react-router-dom'

function About() {
  return (
    <div className="detail about">
      <h2 className="feed_heading">About ManifestoWatch</h2>
      <p>
        In a democracy, the people give power to their leaders for a fixed time. A manifesto is the promise
        that comes with that power. ManifestoWatch lets every citizen look at those promises, say whether they
        were kept, and compare leaders with each other.
      </p>

      <h3>How it works</h3>
      <ul>
        <li>Every promise has 👍 and 👎 buttons. Anyone can read the totals; you need an account to vote.</li>
        <li>You get <b>one vote per promise</b>. You can change it or remove it later.</li>
        <li>More likes than dislikes = <b>Fulfilled</b>. More dislikes = <b>Broken</b>. Equal = <b>Pending</b>.</li>
        <li>The Compare page uses these results to show which Chief Minister is ahead.</li>
      </ul>

      <h3>Why your vote matters</h3>
      <p>
        India is the world's largest democracy. Elections are only one day in five years, but holding leaders
        accountable is a daily job for citizens. Informed voters make better choices.
      </p>

      <h3>Democracy quick facts</h3>
      <ul>
        <li>Every Indian citizen aged 18 or above can vote (voting age was lowered from 21 to 18 in 1988).</li>
        <li>The Election Commission of India is an independent constitutional body (Article 324) that runs elections.</li>
        <li>State assemblies are elected for a term of five years.</li>
        <li>NOTA ("None of the Above") has been available on voting machines since 2013.</li>
        <li>A new voter can register online on the official voter portal (voters.eci.gov.in), and the Voter Helpline number is 1950.</li>
      </ul>

      <h3>Please note</h3>
      <p>
        Promises marked "sample" are placeholders until verified manifesto data is added. Votes are opinions
        of our users, not official government reports.
      </p>

      <p><Link to="/states">Start exploring states →</Link></p>
    </div>
  )
}

export default About
