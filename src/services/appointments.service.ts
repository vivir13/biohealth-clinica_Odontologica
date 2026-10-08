import { supabase } from '@/lib/supabase'

// GET
export async function getAppointments() {
  const { data, error } = await supabase
    .from('appointments')
    .select('*')
    .order('date', { ascending: true })

  if (error) throw error

  return data
}

// CREATE
export async function createAppointment(appointment: any) {
  const { data, error } = await supabase
    .from('appointments')
    .insert([appointment])
    .select()
    .single()

  if (error) {
    console.log('SUPABASE ERROR:', error)
    throw error
  }

  return data
}

// UPDATE
export async function updateAppointment(id: string, appointment: any) {
  const { data, error } = await supabase
    .from('appointments')
    .update(appointment)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error

  return data
}

// DELETE
export async function deleteAppointment(id: string) {
  const { error } = await supabase.from('appointments').delete().eq('id', id)

  if (error) throw error

  return { success: true }
}
