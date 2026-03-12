import { NextResponse } from 'next/server'
import {
  getAppointments,
  createAppointment,
} from '@/services/appointments.service'

export async function GET() {
  const data = await getAppointments()

  return NextResponse.json(data)
}

export async function POST(req: Request) {
  const body = await req.json()

  const data = await createAppointment(body)

  return NextResponse.json(data)
}
