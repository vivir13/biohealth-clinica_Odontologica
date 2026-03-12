'use client'
import {
  User,
  AlertCircle,
  FileText,
  Edit2,
  MessageCircle,
  Image as ImageIcon,
  CheckCircle2,
} from 'lucide-react'

interface PatientCardProps {
  notes?: string
  patientName: string
  patientId: string
  age?: string
  phone?: string
  allergies?: string
  onEdit?: () => void
  onOpenRadiology?: () => void
  onViewAppointments?: () => void
  healthScore?: number
}

export const PatientCard = ({
  notes,
  patientName,
  patientId,
  phone = '521234567890',
  allergies,
  onEdit,
  onOpenRadiology,
  onViewAppointments,
  healthScore = 75,
}: PatientCardProps) => {
  const openWhatsApp = () => {
    const message = `Hola ${patientName}, te contactamos de BioHealth para tu seguimiento médico.`
    const url = `https://wa.me/${phone.replace(/\+/g, '')}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  return (
    <div
      className='bg-white/70 dark:bg-slate-900/10
      backdrop-blur-xl
      rounded-[40px]
      shadow-xl shadow-slate-200/40 dark:shadow-black/30
      border border-slate-200/60 dark:border-slate-800
      overflow-hidden sticky top-8 transition-all
    '
    >
      {/* HEADER */}
      <div className='p-8 flex flex-col items-center text-center border-b border-slate-200/50 dark:border-slate-900 relative'>
        <button
          onClick={onEdit}
          className='absolute top-6 right-6 p-2.5 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-500/10 rounded-2xl transition-all'
        >
          <Edit2 size={16} />
        </button>

        {/* AVATAR + PROGRESS */}
        <div className='relative mb-4 group'>
          <svg className='w-24 h-24 -rotate-90'>
            <circle
              cx='48'
              cy='48'
              r='42'
              stroke='currentColor'
              strokeWidth='6'
              fill='transparent'
              className='text-slate-200 dark:text-slate-700'
            />
            <circle
              cx='48'
              cy='48'
              r='42'
              stroke='currentColor'
              strokeWidth='6'
              fill='transparent'
              strokeDasharray={264}
              strokeDashoffset={264 - (264 * healthScore) / 100}
              className='text-blue-500 transition-all duration-1000 ease-out'
            />
          </svg>

          {/* ✅ AVATAR REDONDO PRO */}
          <div className='absolute inset-0 flex items-center justify-center'>
            <div
              className='w-16 h-16 rounded-full
              bg-gradient-to-br from-slate-900 to-slate-700
              dark:from-slate-900 dark:to-slate-900
              flex items-center justify-center
              text-white
              shadow-lg
              ring-4 ring-white dark:ring-slate-900'
            >
              <User
                size={30}
                strokeWidth={1.5}
                className='text-slate-800 dark:text-white transition-all'
              />
            </div>
          </div>
        </div>

        {/* NAME */}
        <h2
          className='text-xl font-black
         text-slate-800 dark:text-white
          tracking-tight uppercase italic leading-tight'
        >
          {patientName}
        </h2>

        {/* TAGS */}
        <div className='flex gap-2 mt-4'>
          <span className='text-[9px] bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-300 px-3 py-1.5 rounded-full font-black tracking-widest uppercase'>
            {patientId}
          </span>
          <span className='text-[9px] bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 px-3 py-1.5 rounded-full font-black tracking-widest uppercase'>
            {healthScore}% SALUD
          </span>
        </div>
      </div>

      {/* ACCIONES */}
      <div className='grid grid-cols-3 border-b border-slate-200/50 dark:border-slate-800'>
        <QuickActionButton
          icon={<MessageCircle size={18} />}
          label='WhatsApp'
          color='hover:text-green-500 hover:bg-green-50 dark:hover:bg-green-500/10'
          onClick={openWhatsApp}
        />
        <QuickActionButton
          icon={<ImageIcon size={18} />}
          label='Rayos X'
          color='hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-500/10'
          onClick={onOpenRadiology}
        />
        <QuickActionButton
          icon={<CheckCircle2 size={18} />}
          label='Citas'
          color='hover:text-purple-500 hover:bg-purple-50 dark:hover:bg-purple-500/10'
          onClick={onViewAppointments}
        />
      </div>

      <div className='p-6 space-y-6'>
        {/* ALERTAS */}
        <div
          className={`p-5 rounded-[28px] border transition-all ${
            allergies && allergies.toLowerCase() !== 'ninguna'
              ? 'bg-rose-50/70 dark:bg-rose-500/10 border-rose-200 dark:border-rose-500/20 text-rose-700 dark:text-rose-400'
              : 'bg-emerald-50/70 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-400'
          }`}
        >
          <div className='flex items-center gap-2 mb-2 text-[9px] font-black uppercase tracking-[0.2em]'>
            <AlertCircle size={14} /> Alertas Médicas
          </div>
          <p className='text-xs font-bold'>{allergies || 'Sin alertas'}</p>
        </div>

        {/* NOTAS */}
        <div className='space-y-3 pb-4'>
          <h3 className='text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 px-1'>
            <FileText size={14} /> Notas Evolución
          </h3>

          <div
            className='
            text-[11px]
            text-slate-600 dark:text-slate-300
            font-medium
            leading-relaxed
            bg-slate-50/70 dark:bg-slate-800/50
            p-5
            rounded-[28px]
            border border-slate-200/50 dark:border-slate-700
            italic
            min-h-6.25 
          '
          >
            {notes || 'No hay notas registradas.'}
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div
        className='
        px-8 py-4
        bg-slate-900
        dark:bg-slate-950
        flex items-center justify-between
      '
      >
        <span className='text-[8px] font-black text-slate-400 uppercase tracking-widest'>
          Última Cita
        </span>
        <span className='text-[10px] font-black text-white uppercase italic'>
          12 Oct, 2026
        </span>
      </div>
    </div>
  )
}

function QuickActionButton({ icon, label, color, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className={`
        flex flex-col items-center justify-center
        py-5 gap-1.5
        text-slate-400 dark:text-slate-500
        transition-all
        border-r border-slate-200/50 dark:border-slate-800 last:border-0
        ${color}
      `}
    >
      {icon}
      <span className='text-[8px] font-black uppercase tracking-widest'>
        {label}
      </span>
    </button>
  )
}
