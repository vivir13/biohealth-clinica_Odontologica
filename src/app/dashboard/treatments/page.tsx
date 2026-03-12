'use client'
import React, { useState, useEffect } from 'react'
import {
  Activity,
  FileDown,
  Search,
  History,
  CheckCircle2,
  X,
} from 'lucide-react'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { DENTAL_SERVICES } from '@/services/treatmentService'

export default function TreatmentsPage() {
  const [tab, setTab] = useState<'pendientes' | 'pagados'>('pendientes')
  const [data, setData] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState('') // Nuevo estado para el buscador
  const [totalRevenue, setTotalRevenue] = useState(0)

  useEffect(() => {
    const loadData = () => {
      if (tab === 'pendientes') {
        const patients = JSON.parse(
          localStorage.getItem('biohealth_patient_list') || '[]'
        )
        const settings = JSON.parse(
          localStorage.getItem('biohealth_settings') || '{}'
        )
        const pricePerPiece = settings.basePrice || 850

        const pending = patients
          .map((p: any) => {
            const teeth = JSON.parse(
              localStorage.getItem(`bio_teeth_${p.id}`) || '{}'
            )
            const count = Object.keys(teeth).length
            return count > 0
              ? {
                  name: p.name,
                  count,
                  amount: count * pricePerPiece,
                  status: 'Pendiente',
                }
              : null
          })
          .filter(Boolean)
        setData(pending)
      } else {
        const history = JSON.parse(
          localStorage.getItem('biohealth_payments_history') || '[]'
        )
        setData(history)
        setTotalRevenue(
          history.reduce((acc: number, curr: any) => acc + curr.amount, 0)
        )
      }
    }
    loadData()
  }, [tab])

  // LÓGICA DE FILTRADO
  const filteredData = data.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const downloadReport = () => {
    const doc = new jsPDF()
    const settings = JSON.parse(
      localStorage.getItem('biohealth_settings') || '{}'
    )
    const clinicName = settings.name?.toUpperCase() || 'BIOHEALTH CLINIC'

    if (settings.logo) {
      try {
        doc.addImage(settings.logo, 'PNG', 14, 10, 25, 25)
      } catch (e) {}
    }

    doc.setFontSize(20)
    doc.text(clinicName, settings.logo ? 45 : 14, 22)
    doc.setFontSize(10)
    doc.text(
      `REPORTE DE INGRESOS (${tab.toUpperCase()})`,
      settings.logo ? 45 : 14,
      28
    )

    // Usamos filteredData para el reporte PDF también, por si quieres imprimir solo lo que buscaste
    const tableRows = filteredData.map((item) => [
      item.name || 'Paciente',
      tab === 'pendientes' ? `${item.count} piezas` : 'Tratamiento Finalizado',
      `$${item.amount.toLocaleString()}`,
      tab === 'pendientes' ? 'POR COBRAR' : 'PAGADO',
    ])

    autoTable(doc, {
      head: [['Paciente', 'Detalle', 'Monto', 'Estado']],
      body: tableRows,
      startY: 48,
      theme: 'grid',
      headStyles: { fillColor: [15, 23, 42] },
    })

    doc.save(`Reporte_${clinicName.replace(/\s/g, '_')}.pdf`)
  }

  return (
    <div className='p-8 space-y-8 max-w-7xl mx-auto'>
      <div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-4'>
        <div>
          <h1 className='text-4xl font-black  text-slate-800  tracking-tight italic uppercase'>
            Caja y Finanzas
          </h1>
          <p className='text-slate-500 font-medium text-sm'>
            Control de ingresos y tratamientos realizados.
          </p>
        </div>
        <button
          onClick={downloadReport}
          className='flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase hover:bg-blue-600 transition-all shadow-xl'
        >
          <FileDown size={18} /> Exportar PDF
        </button>
      </div>

      {/* BARRA DE BÚSQUEDA Y TABS */}
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-4 items-center'>
        <div className='lg:col-span-8 relative group'>
          <div className='absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors'>
            <Search size={20} />
          </div>
          <input
            type='text'
            placeholder='Buscar paciente por nombre...'
            className='w-full bg-white border border-slate-200 rounded-[24px] pl-14 pr-5 py-4 font-bold text-slate-600 outline-none focus:ring-4 focus:ring-blue-50 shadow-sm transition-all'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className='absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500'
            >
              <X size={18} />
            </button>
          )}
        </div>

        <div className='lg:col-span-4 flex bg-white p-1 rounded-[24px] border border-slate-200 shadow-sm'>
          <button
            onClick={() => setTab('pendientes')}
            className={`flex-1 py-3 rounded-2xl text-[10px] font-black transition-all ${
              tab === 'pendientes'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-100'
                : 'text-slate-400'
            }`}
          >
            PENDIENTES
          </button>
          <button
            onClick={() => setTab('pagados')}
            className={`flex-1 py-3 rounded-2xl text-[10px] font-black transition-all ${
              tab === 'pagados'
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100'
                : 'text-slate-400'
            }`}
          >
            HISTORIAL
          </button>
        </div>
      </div>

      <div className='bg-white rounded-[40px] border border-slate-200 shadow-sm overflow-hidden'>
        <div className='p-6 border-b flex justify-between items-center bg-slate-50/50'>
          <h3 className='text-[10px] font-black text-slate-400 uppercase tracking-widest'>
            Mostrando {filteredData.length} resultados
          </h3>
          {tab === 'pagados' && (
            <p className='text-emerald-600 font-black text-lg'>
              Total: ${totalRevenue.toLocaleString()}
            </p>
          )}
        </div>

        <div className='overflow-x-auto'>
          <table className='w-full text-left'>
            <thead className='bg-slate-50/30'>
              <tr>
                <th className='px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest'>
                  Paciente
                </th>
                <th className='px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest'>
                  Monto
                </th>
                <th className='px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right'>
                  Estado
                </th>
              </tr>
            </thead>
            <tbody className='divide-y divide-slate-100'>
              {filteredData.map((item, idx) => (
                <tr
                  key={idx}
                  className='hover:bg-slate-50/30 transition-colors group'
                >
                  <td className='px-8 py-5 font-black text-slate-700 text-sm group-hover:text-blue-600 transition-colors'>
                    {item.name}
                  </td>
                  <td className='px-8 py-5 font-black text-slate-600'>
                    ${item.amount?.toLocaleString()}
                  </td>
                  <td className='px-8 py-5 text-right'>
                    <span
                      className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest ${
                        tab === 'pendientes'
                          ? 'bg-amber-50 text-amber-600 border border-amber-100'
                          : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                      }`}
                    >
                      {tab === 'pendientes' ? 'Por Cobrar' : 'Pagado'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredData.length === 0 && (
            <div className='p-20 text-center'>
              <p className='text-slate-300 font-black italic uppercase text-xs tracking-[0.2em]'>
                No se encontraron registros
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
