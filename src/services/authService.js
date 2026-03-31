import { supabase } from './supabaseClient'

// Register
export const register = async (email, password) => {
  return await supabase.auth.signUp({ email, password })
}

// Login
export const login = async (email, password) => {
  return await supabase.auth.signInWithPassword({ email, password })
}

// Logout
export const logout = async () => {
  await supabase.auth.signOut();
  localStorage.clear(); 
};