import { createContext, useContext, useEffect, useRef, useState } from "react";
import { supabase } from "../supabaseClient";
import { useAuth } from "./AuthContext";

const VotesContext = createContext(null);

export function VotesProvider({ children }) {
  const { user } = useAuth();

  const [counts, setCounts] = useState({});   // { promiseId: { likes: 3, dislikes: 1 } }
  const [myVotes, setMyVotes] = useState({}); // { promiseId: 1 (like) or -1 (dislike) }

  const myVotesRef = useRef({});  // always has the latest votes (so fast clicks work)
  const queue = useRef({});       // saves votes one after another for each promise

  // Public totals - loaded for everyone, logged in or not
  async function loadCounts() {
    const { data } = await supabase.from("promise_counts").select("*");
    const result = {};
    (data || []).forEach((row) => {
      result[row.promise_id] = { likes: row.likes, dislikes: row.dislikes };
    });
    setCounts(result);
  }

  useEffect(() => {
    loadCounts();

    // Realtime: when any user votes, update the numbers on every screen
    const channel = supabase
      .channel("promise-counts")
      .on("postgres_changes", { event: "*", schema: "public", table: "promise_counts" }, (payload) => {
        const row = payload.new;
        if (!row || !row.promise_id) return;
        setCounts((prev) => ({ ...prev, [row.promise_id]: { likes: row.likes, dislikes: row.dislikes } }));
      })
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, []);

  // This user's own votes - loaded when they login, cleared when they logout
  useEffect(() => {
    if (!user) {
      myVotesRef.current = {};
      setMyVotes({});
      return;
    }
    supabase
      .from("votes")
      .select("promise_id, vote")
      .then(({ data }) => {
        const result = {};
        (data || []).forEach((row) => {
          result[row.promise_id] = row.vote;
        });
        myVotesRef.current = result;
        setMyVotes(result);
      });
  }, [user]);

  // change MY vote on the screen (to = 1, -1 or undefined for "no vote")
  function setMine(promiseId, to) {
    const copy = { ...myVotesRef.current };
    if (to === undefined) delete copy[promiseId];
    else copy[promiseId] = to;
    myVotesRef.current = copy;
    setMyVotes(copy);
  }

  // change the public numbers on the screen right away
  function adjustCounts(promiseId, from, to) {
    setCounts((prev) => {
      const old = prev[promiseId] || { likes: 0, dislikes: 0 };
      let likes = old.likes;
      let dislikes = old.dislikes;
      if (from === 1) likes--;
      if (from === -1) dislikes--;
      if (to === 1) likes++;
      if (to === -1) dislikes++;
      return { ...prev, [promiseId]: { likes: Math.max(0, likes), dislikes: Math.max(0, dislikes) } };
    });
  }

  // value = 1 for like, -1 for dislike
  // The screen updates INSTANTLY, then the vote is saved in the background.
  function vote(promiseId, value) {
    if (!user) return Promise.resolve({ ok: false, error: "Please login to vote." });

    const current = myVotesRef.current[promiseId];
    const next = current === value ? undefined : value; // same button again = remove vote

    // 1. update screen right now (no waiting for the internet)
    setMine(promiseId, next);
    adjustCounts(promiseId, current, next);

    // 2. save to database (queued, so quick clicks never get mixed up)
    const previous = queue.current[promiseId] || Promise.resolve();
    const job = previous.then(async () => {
      const { error } =
        next === undefined
          ? await supabase.from("votes").delete().eq("promise_id", promiseId)
          : await supabase
              .from("votes")
              .upsert({ user_id: user.id, promise_id: promiseId, vote: next }, { onConflict: "user_id,promise_id" });

      if (error) {
        // saving failed -> put everything back like before
        setMine(promiseId, current);
        adjustCounts(promiseId, next, current);
        return { ok: false, error: error.message };
      }
      return { ok: true };
    });
    queue.current[promiseId] = job;
    return job;
  }

  function getCount(promiseId) {
    return counts[promiseId] || { likes: 0, dislikes: 0 };
  }

  return (
    <VotesContext.Provider value={{ counts, myVotes, vote, getCount }}>
      {children}
    </VotesContext.Provider>
  );
}

export const useVotes = () => useContext(VotesContext);
