import { supabase } from '@/lib/supabase'

export async function getPatients() {
  const { data, error } = await supabase
    .from('patients')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error

  return data
}

export async function createPatient(patient: any) {
  const { data, error } = await supabase.from('patients').insert([patient])

  if (error) throw error

  return data
}

export async function updatePatient(id: string, patient: any) {
  const { data, error } = await supabase
    .from('patients')
    .update(patient)
    .eq('id', id)

  if (error) throw error

  return data
}

export async function deletePatient(id: string) {
  const { error } = await supabase.from('patients').delete().eq('id', id)

  if (error) throw error
}
