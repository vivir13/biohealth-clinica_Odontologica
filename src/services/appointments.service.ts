import { supabase } from '@/lib/supabase'

export async function getAppointments() {
  const { data, error } = await supabase
    .from('appointments')
    .select('*')
    .order('date', { ascending: true })

  if (error) throw error

  return data
}

export async function createAppointment(appointment: any) {
  const { data, error } = await supabase
    .from('appointments')
    .insert([appointment])

  if (error) throw error

  return data
}

export async function updateAppointment(id: string, appointment: any) {
  const { data, error } = await supabase
    .from('appointments')
    .update(appointment)
    .eq('id', id)

  if (error) throw error

  return data
}

export async function deleteAppointment(id: string) {
  const { error } = await supabase.from('appointments').delete().eq('id', id)

  if (error) throw error
}
