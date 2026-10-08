import { NextResponse } from 'next/server'

import {
  updateAppointment,
  deleteAppointment,
} from '@/services/appointments.service'

/* ========================= PATCH ========================= */
export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params

    const body = await req.json()

    const data = await updateAppointment(id, body)

    return NextResponse.json(data)
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      { error: 'Error actualizando cita' },
      { status: 500 },
    )
  }
}

/* ========================= PUT ========================= */
export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params

    const body = await req.json()

    const data = await updateAppointment(id, body)

    return NextResponse.json(data)
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      { error: 'Error actualizando cita' },
      { status: 500 },
    )
  }
}

/* ========================= DELETE ========================= */
export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params

    await deleteAppointment(id)

    return NextResponse.json({
      success: true,
    })
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      { error: 'Error eliminando cita' },
      { status: 500 },
    )
  }
}
