import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import { useAuth } from '../context/AuthContext'

// Public comments on one promise. Everyone can read, only logged in users can write.
function Comments({ promiseId }) {
  const { user, fullName } = useAuth()
  const [comments, setComments] = useState([])
  const [text, setText] = useState('')
  const [error, setError] = useState('')

  async function loadComments() {
    const { data } = await supabase
      .from('comments')
      .select('*')
      .eq('promise_id', promiseId)
      .order('created_at', { ascending: false })
    setComments(data || [])
  }

  useEffect(() => {
    loadComments()

    // Realtime: new comments from other people show up automatically
    const channel = supabase
      .channel(`comments-${promiseId}`)
      .on('postgres_changes',
        { event: '*', schema: 'public', table: 'comments', filter: `promise_id=eq.${promiseId}` },
        () => loadComments())
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [promiseId])

  async function handleSubmit(e) {
    e.preventDefault()
    if (text.trim() === '') return

    const { error } = await supabase.from('comments').insert({
      promise_id: promiseId,
      user_id: user.id,
      author_name: fullName,
      body: text.trim(),
    })

    if (error) {
      setError(error.message)
      return
    }
    setError('')
    setText('')
    loadComments()
  }

  async function handleDelete(id) {
    await supabase.from('comments').delete().eq('id', id)
    loadComments()
  }

  return (
    <div className="comments">
      <h3 className="comments_heading">Public opinions ({comments.length})</h3>

      {user ? (
        <form className="comment_form" onSubmit={handleSubmit}>
          <textarea
            className="login_input"
            rows="3"
            maxLength="500"
            placeholder="Share your opinion on this promise..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button className="login_btn" type="submit">Post</button>
        </form>
      ) : (
        <p className="login_sub"><Link to="/logIn">Login</Link> to share your opinion.</p>
      )}

      {error && <p className="login_error">{error}</p>}

      {comments.map((c) => (
        <div key={c.id} className="comment">
          <div className="comment_top">
            <strong>{c.author_name}</strong>
            <span className="comment_date">
              {new Date(c.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
            </span>
          </div>
          <p className="comment_body">{c.body}</p>
          {user && user.id === c.user_id && (
            <button className="comment_delete" onClick={() => handleDelete(c.id)}>Delete</button>
          )}
        </div>
      ))}
    </div>
  )
}

export default Comments
