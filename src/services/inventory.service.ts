import { supabase } from '@/lib/supabase'

export async function getInventory() {
  const { data, error } = await supabase
    .from('inventory')
    .select('*')
    .order('name')

  if (error) throw error

  return data
}

export async function createItem(item: any) {
  const { data, error } = await supabase.from('inventory').insert([item])

  if (error) throw error

  return data
}

export async function updateItem(id: string, item: any) {
  const { data, error } = await supabase
    .from('inventory')
    .update(item)
    .eq('id', id)

  if (error) throw error

  return data
}

export async function deleteItem(id: string) {
  const { error } = await supabase.from('inventory').delete().eq('id', id)

  if (error) throw error
}
