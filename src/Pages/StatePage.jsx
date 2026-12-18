import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import Promise from '../components/Promise';
import Stats from '../components/Stats';
import CMStats from '../components/CMStats';
import { useData } from '../context/DataContext';
import { useVotes } from '../context/VotesContext';
import { getStatus, summarize } from '../utils/helpers';

function StatePage() {
    const { stateSlug } = useParams();
    const { promises, chiefMinisters, loading } = useData();
    const { getCount } = useVotes();

    const [statusFilter, setStatusFilter] = useState("all");
    const [sortBy, setSortBy] = useState("default");
    const [search, setSearch] = useState("");

    if (loading) return <div className="detail"><p>Loading promises...</p></div>

    const cm = chiefMinisters.find((c) => c.state_slug === stateSlug)
    if (!cm) {
      return (
        <div className="detail">
          <p>State not found.</p>
          <Link to="/states">See all states</Link>
        </div>
      )
    }

    const statePromises = promises.filter((p) => p.state_slug === stateSlug)
    const summary = summarize(statePromises, getCount)

    // filter by status (decided by votes) and by search text
    let shown = statePromises.filter((p) => {
      const c = getCount(p.id)
      return (
        (statusFilter === "all" || getStatus(c.likes, c.dislikes) === statusFilter) &&
        p.title.toLowerCase().includes(search.toLowerCase())
      )
    })

    // sort by public votes
    if (sortBy === "liked") {
      shown = [...shown].sort((a, b) => getCount(b.id).likes - getCount(a.id).likes)
    } else if (sortBy === "disliked") {
      shown = [...shown].sort((a, b) => getCount(b.id).dislikes - getCount(a.id).dislikes)
    }

  return (
    <>
      <div className="stateHeading">
        <p>{cm.state_name}</p>
      </div>

      <CMStats cm={cm}/>

      <Stats pending={summary.pending} fulfilled={summary.fulfilled} broken={summary.broken}/>

      <div className="filters">
        <input
          className="login_input"
          type="text"
          placeholder="Search promises..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="login_input" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">All status</option>
          <option value="fulfilled">Fulfilled (more likes)</option>
          <option value="broken">Broken (more dislikes)</option>
          <option value="pending">Pending (equal votes)</option>
        </select>
        <select className="login_input" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="default">Default order</option>
          <option value="liked">Most liked</option>
          <option value="disliked">Most disliked</option>
        </select>
      </div>

      <Promise statePromises={shown}/>
    </>
  )
}

export default StatePage
