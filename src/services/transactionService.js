import { supabase } from './supabaseClient'

// Add transaction
export const addTransaction = async (data) => {
  return await supabase.from('transactions').insert([data])
}

// Get transactions
export const getTransactions = async (userId) => {
  return await supabase
    .from('transactions')
    .select('*')
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
};