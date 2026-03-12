'use client'
import React, { useState, useEffect } from 'react'
import { Save, Building2, Image as ImageIcon, Upload } from 'lucide-react'

export default function SettingsPage() {
  const [clinicData, setClinicData] = useState({
    name: 'BioHealth Clinic',
    doctor: 'Dr. García',
    basePrice: 850,
    logo: '',
  })

  useEffect(() => {
    const saved = localStorage.getItem('biohealth_settings')
    if (saved) setClinicData(JSON.parse(saved))
  }, [])

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setClinicData({ ...clinicData, logo: reader.result as string })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSave = () => {
    localStorage.setItem('biohealth_settings', JSON.stringify(clinicData))
    alert('✅ Configuración y Logo guardados correctamente.')
  }

  return (
    <div className='px-4 py-6 sm:p-8 max-w-6xl mx-auto space-y-8 text-slate-800 dark:text-white'>
      {/* Header */}
      <div className='space-y-2'>
        <h2 className='text-2xl sm:text-3xl font-black tracking-tight italic uppercase'>
          Configuración Pro
        </h2>
        <p className='text-sm sm:text-base text-slate-500 dark:text-slate-400 font-medium'>
          Gestiona la identidad visual y financiera de tu clínica.
        </p>
      </div>

      {/* Layout Responsive */}
      <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8'>
        {/* LOGO */}
        <div className='lg:col-span-1 bg-white dark:bg-[#111827] p-6 sm:p-8 rounded-3xl sm:rounded-[40px] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col items-center text-center'>
          <h3 className='text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 w-full text-left flex items-center gap-2'>
            <ImageIcon size={14} /> Logo de la Clínica
          </h3>

          <div className='w-32 h-32 sm:w-40 sm:h-40 bg-slate-50 dark:bg-slate-900 rounded-2xl sm:rounded-[32px] border-2 border-dashed border-slate-200 dark:border-slate-700 flex items-center justify-center overflow-hidden mb-6 relative group transition-all'>
            {clinicData.logo ? (
              <img
                src={clinicData.logo}
                alt='Logo'
                className='w-full h-full object-contain p-4'
              />
            ) : (
              <div className='text-slate-300 flex flex-col items-center gap-2'>
                <Upload size={28} />
                <span className='text-[10px] font-black uppercase'>
                  Subir Imagen
                </span>
              </div>
            )}

            <input
              type='file'
              accept='image/*'
              onChange={handleLogoUpload}
              className='absolute inset-0 opacity-0 cursor-pointer'
            />
          </div>

          <p className='text-[10px] text-slate-400 font-bold leading-tight uppercase px-4'>
            Recomendado: PNG o JPG con fondo blanco o transparente.
          </p>
        </div>

        {/* DATOS */}
        <div className='lg:col-span-2 space-y-6'>
          <div className='bg-white dark:bg-[#111827] p-6 sm:p-8 rounded-3xl sm:rounded-[40px] border border-slate-200 dark:border-slate-800 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6'>
            <div className='md:col-span-2'>
              <h3 className='text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2'>
                <Building2 size={14} /> Información General
              </h3>
            </div>

            {/* Nombre */}
            <div className='md:col-span-2'>
              <label className='text-[10px] font-black text-slate-400 uppercase ml-1'>
                Nombre de la Clínica
              </label>
              <input
                type='text'
                className='w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3 font-bold text-slate-700 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 transition-all mt-1'
                value={clinicData.name}
                onChange={(e) =>
                  setClinicData({ ...clinicData, name: e.target.value })
                }
              />
            </div>

            {/* Precio */}
            <div className='md:col-span-1'>
              <label className='text-[10px] font-black text-slate-400 uppercase ml-1'>
                Precio Base (Resina)
              </label>
              <div className='relative mt-1'>
                <span className='absolute left-4 top-3.5 font-black text-slate-400 text-sm'>
                  $
                </span>
                <input
                  type='number'
                  className='w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl pl-8 pr-4 py-3 font-black text-slate-700 dark:text-white outline-none focus:ring-2 focus:ring-emerald-500 transition-all'
                  value={clinicData.basePrice}
                  onChange={(e) =>
                    setClinicData({
                      ...clinicData,
                      basePrice: Number(e.target.value),
                    })
                  }
                />
              </div>
            </div>
          </div>

          {/* BOTÓN */}
          <button
            onClick={handleSave}
            className='w-full bg-slate-900 dark:bg-blue-600 text-white py-4 sm:py-5 rounded-2xl sm:rounded-[24px] font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-blue-600 transition-all shadow-xl active:scale-95'
          >
            <Save size={18} /> Guardar Cambios
          </button>
        </div>
      </div>
    </div>
  )
}
