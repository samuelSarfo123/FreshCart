import React, { useState, createContext, useContext, useEffect } from 'react';
import { supabase } from "../config/SupabaseClient";
const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
    const [session, setSession] = useState(null);
    const [loading, setLoading] = useState(true);
    
    useEffect(()=> {
        let active = true;
        let authEventReceived = false;
        const { data: listener } = supabase.auth.onAuthStateChange(
            (event, nextSession) =>{
                if(!active) return;
                authEventReceived = true;
                setSession(nextSession);
                setLoading(false)
            }
        )
          async function checkSession() {
    try {
      const { data, error } = await supabase.auth.getSession();

      if (error) throw error;

      if (active && !authEventReceived) {
        setSession(data.session);
      }
    } catch (error) {
      console.error("Session check failed:", error);

      if (active && !authEventReceived) {
        setSession(null);
      }
    } finally {
      if (active) {
        setLoading(false);
      }
    }
  }

  checkSession();
        return () => {
            active = false;
            listener.subscription.unsubscribe();
        }
    },[]);
    const user = session?.user ?? null;
    return (
        <AuthContext.Provider value={{session, user, loading }}>
            {children}
        </AuthContext.Provider>
    )

}
export function useAuth() {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}