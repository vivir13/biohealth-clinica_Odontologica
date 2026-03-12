import { NextResponse } from 'next/server'
import { getPatients, createPatient } from '@/services/patients.service'

export async function GET() {
  const patients = await getPatients()

  return NextResponse.json(patients)
}

export async function POST(req: Request) {
  const body = await req.json()

  const patient = await createPatient(body)

  return NextResponse.json(patient)
}
