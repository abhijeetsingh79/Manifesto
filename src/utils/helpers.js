// Turns "Himachal Pradesh" into "himachal-pradesh" (used in page links)
export function slugify(name) {
  return name
    .toLowerCase()
    .replace(/\s*&\s*/g, '-and-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

// The status of a promise is decided by PUBLIC VOTES:
//   more likes than dislikes    -> fulfilled
//   more dislikes than likes    -> broken
//   same (or no votes yet)      -> pending
export function getStatus(likes, dislikes) {
  if (likes > dislikes) return 'fulfilled'
  if (dislikes > likes) return 'broken'
  return 'pending'
}

// Counts fulfilled / broken / pending for a list of promises
// getCount(id) gives { likes, dislikes } for one promise
export function summarize(list, getCount) {
  let fulfilled = 0, broken = 0, pending = 0, likes = 0, dislikes = 0

  for (const p of list) {
    const c = getCount(p.id)
    likes += c.likes
    dislikes += c.dislikes
    const status = getStatus(c.likes, c.dislikes)
    if (status === 'fulfilled') fulfilled++
    else if (status === 'broken') broken++
    else pending++
  }

  const total = list.length
  const percent = total === 0 ? 0 : Math.round((fulfilled / total) * 100)
  return { total, fulfilled, broken, pending, percent, likes, dislikes }
}
