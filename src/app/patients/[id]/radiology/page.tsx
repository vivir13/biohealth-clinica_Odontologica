'use client'

import React, { useState, useEffect, use } from 'react'
import Link from 'next/link'
import { ArrowLeft, Image as ImageIcon, Sun, Moon, Upload, Loader2, Calendar, X, Maximize2, Sliders, Eye, ZoomIn, ZoomOut, Trash2 } from 'lucide-react'
import { useTheme } from 'next-themes'
import { supabase } from '@/lib/supabase'

interface Props {
  params: Promise<{
    id: string
  }>
}

interface Radiography {
  id: string
  image_url: string
  image_name: string
  notes: string
  tooth_number?: number | null
  created_at: string
}

export default function RadiologyPage({ params }: Props) {
  const { id } = use(params)
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [patient, setPatient] = useState<any>(null)
  
  /* Estados para las radiografías */
  const [radiographies, setRadiographies] = useState<Radiography[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const [notes, setNotes] = useState('')
  const [selectedTooth, setSelectedTooth] = useState<string>('')

  /* Estados para el Lightbox, Filtros y Zoom */
  const [activeImage, setActiveImage] = useState<Radiography | null>(null)
  const [brightness, setBrightness] = useState<number>(100)
  const [contrast, setContrast] = useState<number>(100)
  const [invert, setInvert] = useState<boolean>(false)
  const [zoom, setZoom] = useState<number>(100) // 🔍 Estado para el nivel de Zoom

  useEffect(() => {
    setMounted(true)
    fetchPatient()
    fetchRadiographies()
  }, [id])

  const fetchPatient = async () => {
    const { data } = await supabase.from('patients').select('name').eq('id', id).single()
    if (data) setPatient(data)
  }

  const fetchRadiographies = async () => {
    const { data, error } = await supabase
      .from('radiographies')
      .select('*')
      .eq('patient_id', id)
      .order('created_at', { ascending: false })

    if (!error && data) {
      setRadiographies(data)
    }
  }
const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return

    // 🛡️ Evita ejecuciones paralelas concurrentes
    if (isUploading) return
    
    // Guardamos una referencia local del archivo y los campos actuales
    const file = e.target.files[0]
    const currentNotes = notes.trim() || 'Radiografía dental estándar'
    const currentTooth = selectedTooth ? parseInt(selectedTooth) : null

    try {
      setIsUploading(true)
      
      const fileExt = file.name.split('.').pop()
      const storedName = `${Date.now()}.${fileExt}`
      const fileName = `${id}/${storedName}`

      // A. Subir archivo a Supabase Storage
      const { error: storageError } = await supabase.storage
        .from('radiographies')
        .upload(fileName, file, { cacheControl: '3600', upsert: true })

      if (storageError) throw storageError

      // B. Obtener URL Pública
      const { data: { publicUrl } } = supabase.storage
        .from('radiographies')
        .getPublicUrl(fileName)

      // C. Insertar registro en la Base de Datos
      const { data: newData, error: dbError } = await supabase
        .from('radiographies')
        .insert({
          patient_id: id,
          image_url: publicUrl,
          notes: currentNotes, 
          image_name: fileName,
          tooth_number: currentTooth
        })
        .select() // 👈 Traemos de vuelta el registro creado con su ID real de la DB

      if (dbError) throw dbError

      // Limpiamos los inputs del formulario inmediatamente
      setNotes('')
      setSelectedTooth('')
      
      // D. Actualizamos el estado de manera limpia
      if (newData && newData.length > 0) {
        // Añadimos el nuevo registro al inicio de la lista sin duplicar consultas
        setRadiographies((prev) => [newData[0], ...prev])
      } else {
        // Fallback seguro en caso de que no devuelva el select()
        await fetchRadiographies()
      }

      alert('¡Radiografía cargada con éxito! 🦷')

    } catch (error) {
      console.error('ERROR COMPLETO:', error)
      alert(JSON.stringify(error))
    } finally {
      setIsUploading(false)
      // 🧼 Limpieza del input nativo del navegador para evitar loops de re-renderizado
      e.target.value = ''
    }
  }
  /* 🗑️ Función para eliminar la radiografía por completo */
  const handleDelete = async (img: Radiography) => {
  const confirmDelete = window.confirm('¿Estás seguro de que deseas eliminar esta radiografía? Esta acción no se puede deshacer.')
  if (!confirmDelete) return

  try {
    // 1. Intentar limpiar el Storage
    let storagePath = img.image_name

    // Si por alguna razón image_name no tiene la ruta completa, la extraemos de la URL
    if (!storagePath && img.image_url) {
      // Extrae "id-paciente/archivo.ext" de la URL de Supabase
      const parts = img.image_url.split('/radiographies/')
      if (parts.length > 1) {
        storagePath = parts[1]
      }
    }

    if (storagePath) {
      console.log('Intentando borrar archivo del Storage:', storagePath)
      const { error: storageError } = await supabase.storage
        .from('radiographies')
        .remove([storagePath])
      
      if (storageError) {
        console.warn('Aviso en Storage (posible falta de permisos o archivo inexistente):', storageError)
      }
    }

    // 2. Borrar la fila en la Base de Datos (Esto DEBE ejecutarse siempre)
    console.log('Intentando borrar registro de la DB con ID:', img.id)
    const { error: dbError } = await supabase
      .from('radiographies')
      .delete()
      .eq('id', img.id)

    if (dbError) throw dbError

    // 3. Actualizar la interfaz local inmediatamente
    setRadiographies((prev) => prev.filter((item) => item.id !== img.id))
    alert('Estudio eliminado con éxito del expediente.')

  } catch (error) {
    console.error('ERROR AL ELIMINAR:', error)
    alert('No se pudo completar la eliminación del registro.')
  }
}
  

  const closeLightbox = () => {
    setActiveImage(null)
    setBrightness(100)
    setContrast(100)
    setInvert(false)
    setZoom(100) // Resetear zoom al cerrar
  }

  if (!patient) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 dark:bg-[#020617] text-slate-400 font-bold text-xs uppercase tracking-widest animate-pulse">
        Cargando módulo de imagen...
      </div>
    )
  }

  const isDark = mounted && theme === 'dark'

  return (
    <div style={{ background: isDark ? '#020617' : '#f1f5f9' }} className="min-h-screen transition-colors duration-300">
      <div className={`px-4 py-6 sm:p-8 max-w-7xl mx-auto space-y-6 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
        
        {/* HEADER */}
        <div className={`flex flex-row justify-between items-center gap-4 border-b pb-6 ${isDark ? 'border-slate-800/60' : 'border-slate-200'}`}>
          <div className="flex items-center gap-4">
            <Link
              href={`/patients/${id}`}
              className={`p-2.5 rounded-xl border transition-all shadow-sm flex items-center justify-center ${
                isDark ? 'bg-[#0f172a] border-slate-800/60 text-slate-300 hover:bg-blue-500/10' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-blue-600'
              }`}
            >
              <ArrowLeft size={16} />
            </Link>

            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center border flex-shrink-0 ${
                isDark ? 'bg-blue-500/5 text-blue-400 border-blue-500/10' : 'bg-blue-500/10 text-blue-600 border-blue-500/20'
              }`}>
                <ImageIcon size={20} />
              </div>
              <div>
                <p className={`text-[10px] font-black uppercase tracking-widest ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Estudios de Imagen</p>
                <h1 className={`text-xl sm:text-2xl font-black uppercase italic tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>Radiografías</h1>
              </div>
            </div>
          </div>

          {mounted && (
            <button
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              className={`p-2.5 rounded-xl border shadow-sm transition-all flex items-center justify-center ${
                isDark ? 'bg-[#0f172a] border-slate-800/60 text-slate-300 hover:bg-slate-800/50' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {isDark ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-indigo-600" />}
            </button>
          )}
        </div>

        {/* PACIENTE */}
        <div className={`border p-6 rounded-[24px] shadow-sm ${isDark ? 'bg-[#0f172a] border-slate-800/50' : 'bg-white border-slate-200'}`}>
          <p className={`text-[10px] font-black uppercase tracking-widest ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Paciente Asignado</p>
          <p className={`text-xl font-black uppercase italic mt-1 ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>{patient.name}</p>
        </div>

        {/* COMPONENTE DE CARGA */}
        <div className={`border p-6 rounded-[24px] shadow-sm ${isDark ? 'bg-[#0f172a] border-slate-800/50' : 'bg-white border-slate-200'}`}>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Nota o Descripción del Estudio (Escríbela antes de subir el archivo)</label>
                <input 
                  type="text"
                  placeholder="Ej. Panorámica inicial, Control de molar 38..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className={`w-full mt-1 px-4 py-2.5 rounded-xl text-sm border focus:outline-none transition-all ${
                    isDark ? 'bg-[#020617] border-slate-800 text-white focus:border-blue-500/50' : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-600'
                  }`}
                />
              </div>

              <div>
  <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
    Vincular a Diente (FDI)
  </label>
  <select
    value={selectedTooth}
    onChange={(e) => setSelectedTooth(e.target.value)}
    className={`w-full mt-1 px-4 py-2.5 rounded-xl text-sm border focus:outline-none transition-all ${
      isDark ? 'bg-[#020617] border-slate-800 text-white focus:border-blue-500/50' : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-600'
    }`}
  >
    <option value="">Estudio General / Completo</option>
    
    {/* Cuadrante 1: Superior Derecho */}
    <optgroup label="Cuadrante 1 - Superior Derecho">
      {[18, 17, 16, 15, 14, 13, 12, 11].map((num) => (
        <option key={num} value={num}>Diente {num} (Tercer molar a Central)</option>
      ))}
    </optgroup>

    {/* Cuadrante 2: Superior Izquierdo */}
    <optgroup label="Cuadrante 2 - Superior Izquierdo">
      {[21, 22, 23, 24, 25, 26, 27, 28].map((num) => (
        <option key={num} value={num}>Diente {num} (Central a Tercer molar)</option>
      ))}
    </optgroup>

    {/* Cuadrante 3: Inferior Izquierdo */}
    <optgroup label="Cuadrante 3 - Inferior Izquierdo">
      {[31, 32, 33, 34, 35, 36, 37, 38].map((num) => (
        <option key={num} value={num}>Diente {num} (Central a Tercer molar)</option>
      ))}
    </optgroup>

    {/* Cuadrante 4: Inferior Derecho */}
    <optgroup label="Cuadrante 4 - Inferior Derecho">
      {[48, 47, 46, 45, 44, 43, 42, 41].map((num) => (
        <option key={num} value={num}>Diente {num} (Tercer molar a Central)</option>
      ))}
    </optgroup>
  </select>
</div>
            </div>

            <label className={`border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
              isDark ? 'border-slate-800 bg-slate-900/20 hover:bg-slate-900/40' : 'border-slate-200 bg-slate-50/50 hover:bg-slate-100/50'
            }`}>
              <input type="file" accept="image/*" onChange={handleUpload} className="hidden" disabled={isUploading} />
              {isUploading ? (
                <>
                  <Loader2 size={32} className="text-blue-500 animate-spin mb-2" />
                  <p className="text-sm font-bold text-blue-500">Subiendo archivo a Supabase...</p>
                </>
              ) : (
                <>
                  <Upload size={32} className="text-slate-400 mb-2" />
                  <p className="text-sm font-bold">Haz clic para seleccionar o arrastrar la radiografía</p>
                </>
              )}
            </label>
          </div>
        </div>

        {/* GALERÍA DE RADIOGRAFÍAS */}
        <div className={`border p-6 rounded-[24px] shadow-sm ${isDark ? 'bg-[#0f172a] border-slate-800/50' : 'bg-white border-slate-200'}`}>
          <h3 className="text-sm font-black uppercase tracking-wider mb-4 text-slate-400">Galería de Radiografías</h3>
          
          {radiographies.length === 0 ? (
            <div className="text-center py-12 text-slate-400">No hay radiografías registradas en este expediente todavía.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {radiographies.map((img) => (
                <div key={img.id} className={`border rounded-2xl overflow-hidden shadow-sm flex flex-col group ${isDark ? 'bg-[#020617] border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="relative overflow-hidden block aspect-video bg-black flex items-center justify-center">
                    <img src={img.image_url} alt={img.notes} className="object-cover w-full h-full" />
                    <button 
                      onClick={() => setActiveImage(img)}
                      className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white font-bold text-xs gap-2"
                    >
                      <Maximize2 size={20} />
                      ANALIZAR ESTUDIO
                    </button>
                  </div>
                  
                  <div className="p-4 flex flex-col justify-between flex-grow space-y-2">
                    <div>
                      {img.tooth_number && (
                        <span className="inline-block text-[9px] font-black uppercase tracking-widest bg-blue-500/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded-md mb-1">
                          Diente {img.tooth_number}
                        </span>
                      )}
                      <p className="text-xs font-bold tracking-tight line-clamp-2 uppercase italic text-slate-700 dark:text-slate-300">
                        {img.notes}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-1.5 text-[10px] text-slate-400 font-bold pt-1 border-t border-slate-100 dark:border-slate-800/50">
                      <div className="flex items-center gap-1">
                        <Calendar size={12} />
                        {new Date(img.created_at).toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' })}
                      </div>
                      
                      {/* 🗑️ BOTÓN ELIMINAR DE LA GALERÍA */}
                      <button 
                        onClick={() => handleDelete(img)}
                        className="text-red-400 hover:text-red-500 p-1 rounded-lg transition-colors"
                        title="Eliminar radiografía"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Visor Lightbox con Zoom Avanzado y Filtros */}
      {activeImage && (
        <div className="fixed inset-0 bg-black/95 z-50 flex flex-col md:flex-row">
          <button onClick={closeLightbox} className="absolute top-4 right-4 text-white hover:text-slate-300 z-50 md:hidden bg-slate-900 p-2 rounded-full">
            <X size={24} />
          </button>

          {/* Área del Visor (Soporta desbordamiento para el Zoom) */}
          <div className="flex-1 flex items-center justify-center p-4 md:p-12 border-b md:border-b-0 md:border-r border-slate-800 overflow-auto bg-slate-950 select-none">
            <div 
              className="transition-transform duration-200 ease-out"
              style={{ transform: `scale(${zoom / 100})` }} // Aplica el Zoom interactivo
            >
              <img 
                src={activeImage.image_url} 
                alt="Visor Clínico"
                style={{ 
                  filter: `brightness(${brightness}%) contrast(${contrast}%) ${invert ? 'invert(1)' : 'invert(0)'}` 
                }}
                className="max-w-full max-h-[65vh] md:max-h-[85vh] object-contain rounded-lg shadow-2xl"
              />
            </div>
          </div>

          {/* Panel Lateral de Ajustes Radiológicos */}
          <div className="w-full md:w-80 bg-[#0f172a] text-slate-200 p-6 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-6">
              <div className="hidden md:flex justify-between items-center pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2 text-blue-400 font-black text-xs uppercase tracking-wider">
                  <Eye size={16} /> Visor de Diagnóstico
                </div>
                <button onClick={closeLightbox} className="text-slate-400 hover:text-white">
                  <X size={20} />
                </button>
              </div>

              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Estudio</p>
                <h4 className="text-sm font-bold text-white uppercase italic mt-0.5">{activeImage.notes}</h4>
                {activeImage.tooth_number && (
                  <p className="text-xs text-blue-400 font-bold mt-1">Órgano Dental {activeImage.tooth_number}</p>
                )}
              </div>

              {/* Controles de Imagen */}
              <div className="space-y-4 pt-4 border-t border-slate-800">
                
                {/* 🔍 CONTROL DE ZOOM PREMIUM */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-400 uppercase tracking-wider text-[11px]">Zoom Óptico</span>
                    <span className="text-blue-400">{zoom}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setZoom(Math.max(50, zoom - 25))}
                      className="p-2 bg-slate-900 border border-slate-800 rounded-xl hover:bg-slate-800 text-slate-300"
                    >
                      <ZoomOut size={16} />
                    </button>
                    <input 
                      type="range" min="50" max="300" value={zoom} 
                      onChange={(e) => setZoom(Number(e.target.value))} 
                      className="flex-1 accent-blue-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer" 
                    />
                    <button 
                      onClick={() => setZoom(Math.min(300, zoom + 25))}
                      className="p-2 bg-slate-900 border border-slate-800 rounded-xl hover:bg-slate-800 text-slate-300"
                    >
                      <ZoomIn size={16} />
                    </button>
                  </div>
                </div>

                {/* Control Brillo */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-400">Brillo</span>
                    <span className="text-blue-400">{brightness}%</span>
                  </div>
                  <input type="range" min="50" max="200" value={brightness} onChange={(e) => setBrightness(Number(e.target.value))} className="w-full accent-blue-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer" />
                </div>

                {/* Control Contraste */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-400">Contraste</span>
                    <span className="text-blue-400">{contrast}%</span>
                  </div>
                  <input type="range" min="50" max="200" value={contrast} onChange={(e) => setContrast(Number(e.target.value))} className="w-full accent-blue-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer" />
                </div>

                <div className="pt-2">
                  <button 
                    onClick={() => setInvert(!invert)}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold border transition-all ${
                      invert ? 'bg-amber-500/10 border-amber-500 text-amber-400' : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    {invert ? '✓ Modo Negativo Activado' : 'Filtro Negativo (Invertir)'}
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800 text-[10px] text-slate-500 font-bold text-center uppercase tracking-wider">
              BioHealth Image Engine
            </div>
          </div>
        </div>
      )}
    </div>
  )
}