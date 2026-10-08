import { NextResponse } from 'next/server'

import { deleteInventoryItem } from '@/services/inventory.service'

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params

    await deleteInventoryItem(id)

    return NextResponse.json({
      success: true,
    })
  } catch (error) {
    console.error(error)

    return NextResponse.json(
      { error: 'Error eliminando producto' },
      { status: 500 },
    )
  }
}
