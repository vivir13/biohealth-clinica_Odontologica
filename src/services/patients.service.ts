import { supabase } from '@/lib/supabase'

/* ================= OBTENER ================= */

export async function getPatients() {
  const { data, error } = await supabase
    .from('patients')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.log('SUPABASE GET ERROR:', error)
    throw error
  }

  return data
}

/* ================= CREAR ================= */

export async function createPatient(patient: any) {
  const { name, age, status, doctor, allergies } = patient

  const { data, error } = await supabase
    .from('patients')
    .insert([{ name, age: age ? Number(age) : null, status, doctor, allergies }])
    .select()

  if (error) {
    console.log('SUPABASE INSERT ERROR:', error)
    throw error
  }
  console.log('PACIENTE CREADO:', data?.[0])


  return data[0]
}

/* ================= EDITAR ================= */

export async function updatePatient(id: string, patient: any) {
  try {
    const { name, age, status, doctor, allergies } = patient

     console.log('UPDATE RECIBIDO =>', patient)


    const { data, error } = await supabase
      .from('patients')
      .update({
        name,
        age: age ? Number(age) : null,
        status,
        doctor,
        allergies,
      })
      .eq('id',id)
      .select()

      console.log('ACTUALIZADO =>', data)
console.log('ERROR UPDATE =>', error)

    if (error) {
      console.log('SUPABASE UPDATE ERROR DIRECTO:', error)
      throw error
    }

    console.log('ACTUALIZADO =>', data)

    return data ? data[0] : null
  } catch (err) {
    console.error('Error en catch de updatePatient service:', err)
    throw err
  }
}

/* ================= ELIMINAR ================= */

export async function deletePatient(id: string) {
  const formattedId = isNaN(Number(id)) ? id : Number(id)

  const { error } = await supabase
    .from('patients')
    .delete()
    .eq('id', formattedId)

  if (error) {
    console.log('SUPABASE DELETE ERROR:', error)
    throw error
  }

  return true
}