import { NextResponse } from 'next/server'
import { getInventory, createItem } from '@/services/inventory.service'

export async function GET() {
  const items = await getInventory()

  return NextResponse.json(items)
}

export async function POST(req: Request) {
  const body = await req.json()

  const item = await createItem(body)

  return NextResponse.json(item)
}
