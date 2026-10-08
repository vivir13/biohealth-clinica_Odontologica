import { NextResponse } from 'next/server'
import { createPatient, getPatients } from '@/services/patients.service'

export async function GET() {
  try {
    const patients = await getPatients()

    return NextResponse.json(patients)
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      { error: 'Error obteniendo pacientes' },
      { status: 500 },
    )
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()

    console.log('BODY RECIBIDO:', body)

    const patient = await createPatient(body)

    console.log('PACIENTE CREADO:', patient)

    return NextResponse.json(patient)
  } catch (error) {
    console.error('ERROR POST:', error)

    return NextResponse.json(
      { error: 'Error creando paciente' },
      { status: 500 },
    )
  }
}
