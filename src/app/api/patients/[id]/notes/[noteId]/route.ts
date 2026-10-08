import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function DELETE(
  req: Request,
  {
    params,
  }: {
    params: Promise<{
      noteId: string
    }>
  }
) {
  try {
    const { noteId } = await params

    const { error } = await supabase
      .from('patient_notes')
      .delete()
      .eq('id', noteId)

     if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      )
      
    }

    return NextResponse.json({
      success: true,
    })
  } catch (error) {
 

    return NextResponse.json(
      { error: 'Error eliminando nota' },
      { status: 500 }
    )
  }
}