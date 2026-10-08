import { NextResponse } from 'next/server'
import { updatePatient, deletePatient } from '@/services/patients.service'

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
   const { id } = await params
  try {
    const body = await req.json()

    const { id } = await params

    console.log('PARAMS ID =>', id)
    console.log('BODY =>', body)

    const updated = await updatePatient(id, body)

    return NextResponse.json(updated)
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      { error: 'Error al actualizar paciente' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    await deletePatient(id)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      { error: 'Error al eliminar paciente' },
      { status: 500 }
    )
  }
}