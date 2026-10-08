import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

/* ================= GET ================= */
export async function GET() {
  try {
    const { data, error } = await supabase
      .from('appointments')
      .select(`*`)
      .order('created_at', {
        ascending: false,
      })

    if (error) {
      console.error(error)

      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json(data)

  } catch (error) {
    console.error(error)

    return NextResponse.json(
      { error: 'Server Error' },
      { status: 500 }
    )
  }
}


/* ================= POST ================= */

export async function POST(req: Request) {
  try {
    const body = await req.json()

    const {
  patient_id,
  patient_name,

  doctor,

  date,
  time,
  type,
  note,
  status,
  price,
  status_payment,
  payment_method,
  treatment,
} = body

    const { data, error } = await supabase
      .from('appointments')
      .insert([
        {
         patient_id,
      patient_name,

      doctor,

      date,
      time,
      type,
      note,
      status,
      price,
      status_payment,
      payment_method,
      treatment,
            },
      ])
      .select()

    if (error) {
      console.error(error)

      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 },
    )
  }
}
