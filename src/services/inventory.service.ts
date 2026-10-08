import { supabase } from '@/lib/supabase'

/* ===================== GET ===================== */
export async function getInventory() {
  const { data, error } = await supabase
    .from('inventory')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error

  return data
}

/* ===================== CREATE ===================== */
export async function createInventoryItem(item: any) {
  const { data, error } = await supabase
    .from('inventory')
    .insert([item])
    .select()
    .single()

  if (error) throw error

  return data
}

/* ===================== DELETE ===================== */
export async function deleteInventoryItem(id: string) {
  const { error } = await supabase.from('inventory').delete().eq('id', id)

  if (error) throw error

  return { success: true }
}
