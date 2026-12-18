import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

const DataContext = createContext(null);

// Loads promises and chief ministers from Supabase ONE time and shares them with every page
export function DataProvider({ children }) {
  const [promises, setPromises] = useState([]);
  const [chiefMinisters, setChiefMinisters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadAll() {
    setLoading(true);

    const cmResult = await supabase.from("chief_ministers").select("*").order("state_name");
    if (cmResult.error) {
      setError(cmResult.error.message);
      setLoading(false);
      return;
    }

    // Supabase gives max 1000 rows per request, so load in pages
    let all = [];
    let from = 0;
    while (true) {
      const { data, error } = await supabase
        .from("promises")
        .select("*")
        .order("id")
        .range(from, from + 999);
      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }
      all = all.concat(data);
      if (data.length < 1000) break;
      from += 1000;
    }

    setChiefMinisters(cmResult.data);
    setPromises(all);
    setError("");
    setLoading(false);
  }

  useEffect(() => {
    loadAll();
  }, []);

  return (
    <DataContext.Provider value={{ promises, chiefMinisters, loading, error, reload: loadAll }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
