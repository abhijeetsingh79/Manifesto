import React, { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'

function Feed() {
  const [feedData, setFeedData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase
      .from('feed')
      .select('*')
      .order('date', { ascending: false })
      .then(({ data }) => {
        setFeedData(data || [])
        setLoading(false)
      })
  }, [])

  return (
    <>
      <div className="feed">
        <h2 className="feed_heading">Latest Feed</h2>

        {loading && <p>Loading...</p>}

        {feedData.map((blog) => (
          <div key={blog.id} className="feed_card">
            <img className="feed_img" src={blog.image} alt={blog.title} />

            <div className="feed_body">
              <p className="feed_date">
                {new Date(blog.date).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </p>
              <h3 className="feed_title">{blog.title}</h3>
              <p className="feed_text">{blog.text}</p>
            </div>
          </div>
        ))}
    </div>
    </>
  )
}

export default Feed
