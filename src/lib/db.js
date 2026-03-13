import { supabase } from './supabase'

/**
 * Fetch all rows from a table, with optional equality filters.
 * Results are ordered newest-first.
 */
export async function dbQuery(table, filter = {}) {
  let q = supabase.from(table).select('*')
  Object.entries(filter).forEach(([k, v]) => { q = q.eq(k, v) })
  const { data, error } = await q.order('created_at', { ascending: false })
  if (error) console.error(error)
  return data || []
}

/** Insert a single row and return it. */
export async function dbInsert(table, row) {
  const { data, error } = await supabase.from(table).insert([row]).select()
  if (error) throw error
  return data[0]
}

/** Update a row by id and return the updated row. */
export async function dbUpdate(table, id, patch) {
  const { data, error } = await supabase.from(table).update(patch).eq('id', id).select()
  if (error) throw error
  return data[0]
}

/** Delete a row by id. */
export async function dbDelete(table, id) {
  const { error } = await supabase.from(table).delete().eq('id', id)
  if (error) throw error
}
