import { NextResponse } from 'next/server'

import { getInventory, createInventoryItem } from '@/services/inventory.service'

/* ========================= GET ========================= */
export async function GET() {
  try {
    const data = await getInventory()

    return NextResponse.json(data)
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      { error: 'Error obteniendo inventario' },
      { status: 500 },
    )
  }
}

/* ========================= POST ========================= */
export async function POST(req: Request) {
  try {
    const body = await req.json()

    const data = await createInventoryItem(body)

    return NextResponse.json(data)
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      { error: 'Error creando producto' },
      { status: 500 },
    )
  }
}
