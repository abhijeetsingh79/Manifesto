import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true until we know if someone is logged in

  useEffect(() => {
    // Restore the session after page refresh
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setLoading(false);
    });

    // Runs every time someone logs in or out (also in other tabs)
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  const signup = async ({ fullName, email, password }) => {
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: { data: { full_name: fullName.trim() } }, // saved with the user
    });

    if (error) return { ok: false, error: error.message };

    // Supabase returns a user with no identities when the email already exists
    if (data.user && data.user.identities && data.user.identities.length === 0) {
      return { ok: false, error: "This email is already registered. Please login." };
    }

    // no session = email confirmation is turned ON in Supabase
    return { ok: true, needsConfirm: !data.session };
  };

  const login = async ({ email, password }) => {
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  };

  const logout = async () => {
    await supabase.auth.signOut();
  };

  const fullName = user ? user.user_metadata?.full_name || user.email : "";
  const firstName = fullName.split(" ")[0];

  return (
    <AuthContext.Provider value={{ user, loading, fullName, firstName, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
