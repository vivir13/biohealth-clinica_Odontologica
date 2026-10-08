'use client'

import { useEffect, useState } from 'react'
import { FileText, Plus } from 'lucide-react'

interface Props {
  patientId: string
}

export default function PatientNotes({ patientId }: Props) {
  const [notes, setNotes] = useState<any[]>([])
  const [newNote, setNewNote] = useState('')
  const [loading, setLoading] = useState(false)

  const fetchNotes = async () => {
    try {
      const res = await fetch(
        `/api/patients/${patientId}/notes`
      )

      if (!res.ok) {
        throw new Error('Error obteniendo notas')
      }

      const data = await res.json()

      setNotes(data || [])
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    if (patientId) {
      fetchNotes()
    }
  }, [patientId])

  const saveNote = async () => {
    if (!newNote.trim()) return

    try {
      setLoading(true)

      const res = await fetch(
        `/api/patients/${patientId}/notes`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            note: newNote,
          }),
        },
      )

      if (!res.ok) {
        throw new Error('Error guardando nota')
      }

      setNewNote('')
      await fetchNotes()
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }
const deleteNote = async (noteId: string) => {
  const confirmDelete = confirm(
    '¿Deseas eliminar esta nota?'
  )

  if (!confirmDelete) return

  try {
    const res = await fetch(
      `/api/patients/${patientId}/notes/${noteId}`,
      {
        method: 'DELETE',
      }
    )

    if (!res.ok) {
      throw new Error('Error eliminando nota')
    }

    await fetchNotes()
  } catch (error) {
    console.error(error)
  }
}

  return (
    <div className='mt-6'>
      <div className='flex items-center justify-between mb-3'>
        <h3 className='text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 flex items-center gap-2'>
          <FileText size={12} />
          Notas de Evolución
        </h3>
      </div>

      <textarea
        value={newNote}
        onChange={(e) => setNewNote(e.target.value)}
        placeholder='Agregar nota clínica...'
        className='w-full rounded-xl bg-[#070b19] border border-slate-800 p-3 text-xs text-slate-200 resize-none min-h-[100px]'
      />

      <button
        onClick={saveNote}
        disabled={loading}
        className='mt-2 w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-2 text-xs font-bold flex items-center justify-center gap-2'
      >
        <Plus size={12} />
        {loading ? 'Guardando...' : 'Guardar Nota'}
      </button>

      <div className='mt-4 space-y-2 max-h-[300px] overflow-y-auto'>
        {notes.length === 0 && (
          <div className='bg-[#0b1325] border border-slate-800 rounded-xl p-4 text-xs italic text-slate-400'>
            No hay notas registradas.
          </div>
        )}

        {notes.map((note) => (
          <div
            key={note.id}
            className=' relative bg-[#0b1325] border border-slate-800 rounded-xl p-3'
          >
            <button
      onClick={() => deleteNote(note.id)}
      className='absolute top-2 right-2 text-red-400 hover:text-red-300 text-xs font-bold'
    >
      ✕
    </button>
            <p className='text-xs text-slate-200'>
              {note.note}
            </p>

            <p className='text-[10px] text-slate-500 mt-2'>
              {new Date(note.created_at,).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}