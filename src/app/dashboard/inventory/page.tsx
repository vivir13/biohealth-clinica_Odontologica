'use client'
import React, { useState, useEffect } from 'react'
import {
  Plus,
  Search,
  AlertTriangle,
  FileText,
  Trash2,
  Syringe,
  FlaskConical,
  ShieldCheck,
  Box,
  X,
} from 'lucide-react'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

const CATEGORIES = [
  {
    id: 'anestesia',
    name: 'Anestesia',
    icon: Syringe,
    activeColor: 'text-blue-600 bg-blue-50',
  },
  {
    id: 'resinas',
    name: 'Resinas',
    icon: FlaskConical,
    activeColor: 'text-blue-600 bg-blue-50',
  },
  {
    id: 'bioseguridad',
    name: 'Protección',
    icon: ShieldCheck,
    activeColor: 'text-emerald-600 bg-emerald-50',
  },
  {
    id: 'otros',
    name: 'Otros',
    icon: Box,
    activeColor: 'text-slate-600 bg-slate-50',
  },
]

export default function InventoryPage() {
  const [inventory, setInventory] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [newItem, setNewItem] = useState({
    name: '',
    category: 'otros',
    stock: 0,
    min: 5,
    unit: 'unidades',
  })

  useEffect(() => {
    const saved = localStorage.getItem('biohealth_inventory')
    if (saved) setInventory(JSON.parse(saved))
  }, [])

  const saveInventory = (newInv: any[]) => {
    setInventory(newInv)
    localStorage.setItem('biohealth_inventory', JSON.stringify(newInv))
  }

  const addItem = (e: React.FormEvent) => {
    e.preventDefault()
    saveInventory([...inventory, { ...newItem, id: Date.now().toString() }])
    setShowAddModal(false)
    setNewItem({
      name: '',
      category: 'otros',
      stock: 0,
      min: 5,
      unit: 'unidades',
    })
  }

  const generateOrder = () => {
    const doc = new jsPDF()
    const settings = JSON.parse(
      localStorage.getItem('biohealth_settings') || '{}',
    )
    const clinicName = settings.name?.toUpperCase() || 'BIOHEALTH CLINIC'
    const lowStock = inventory.filter((i) => i.stock <= i.min)

    if (lowStock.length === 0) return alert('✅ El inventario está completo.')

    doc.setFontSize(20)
    doc.text('ORDEN DE COMPRA', 14, 20)

    autoTable(doc, {
      head: [['Insumo', 'Stock', 'Mínimo']],
      body: lowStock.map((i) => [i.name, i.stock, i.min]),
      startY: 30,
    })

    doc.save(`Orden_${clinicName}.pdf`)
  }

  return (
    <div className='px-4 py-6 sm:p-8 space-y-6 sm:space-y-8 max-w-7xl mx-auto'>
      {/* HEADER */}
      <div className='flex flex-col sm:flex-row sm:justify-between sm:items-end gap-6'>
        <div>
          <h2 className='text-2xl sm:text-3xl font-black text-slate-800 tracking-tight italic uppercase'>
            Inventario
          </h2>
          <p className='text-slate-500 font-medium text-sm'>
            Gestión de insumos y materiales clínicos.
          </p>
        </div>

        <div className='flex flex-col sm:flex-row gap-3 w-full sm:w-auto'>
          <button
            onClick={generateOrder}
            className='w-full sm:w-auto p-4 bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-blue-600 hover:border-blue-200 transition-all shadow-sm flex justify-center'
          >
            <FileText size={20} />
          </button>

          <button
            onClick={() => setShowAddModal(true)}
            className='w-full sm:w-auto bg-blue-600 text-white px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-slate-900 transition-all shadow-xl shadow-blue-100 active:scale-95'
          >
            <Plus size={18} /> Agregar Material
          </button>
        </div>
      </div>

      {/* BUSCADOR */}
      <div className='relative group'>
        <Search
          className='absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors'
          size={18}
        />
        <input
          type='text'
          placeholder='Escribe para buscar material...'
          className='w-full bg-white border border-slate-200 rounded-2xl sm:rounded-[24px] pl-12 sm:pl-16 pr-5 py-4 sm:py-5 font-bold text-sm sm:text-base text-slate-600 outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all shadow-sm'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* GRID */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6'>
        {inventory
          .filter((i) =>
            i.name.toLowerCase().includes(searchTerm.toLowerCase()),
          )
          .map((item) => {
            const cat =
              CATEGORIES.find((c) => c.id === item.category) || CATEGORIES[3]
            const isLow = item.stock <= item.min

            return (
              <div
                key={item.id}
                className='bg-white p-5 sm:p-7 rounded-2xl sm:rounded-[35px] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all relative group overflow-hidden'
              >
                {isLow && (
                  <div className='absolute top-0 left-0 w-full h-1 bg-rose-500' />
                )}

                <div className='flex justify-between items-start mb-4 sm:mb-6'>
                  <div
                    className={`p-3 sm:p-4 rounded-xl ${
                      isLow ? 'bg-rose-50 text-rose-500' : cat.activeColor
                    }`}
                  >
                    <cat.icon size={20} />
                  </div>

                  <button
                    onClick={() =>
                      saveInventory(inventory.filter((i) => i.id !== item.id))
                    }
                    className='opacity-100 sm:opacity-0 sm:group-hover:opacity-100 p-2 text-slate-300 hover:text-rose-500 transition-all'
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <h3 className='font-black text-slate-800 uppercase text-[11px] tracking-widest'>
                  {item.name}
                </h3>

                <div className='mt-3 sm:mt-4 flex items-baseline gap-2'>
                  <span
                    className={`text-3xl sm:text-4xl font-black tracking-tighter ${
                      isLow ? 'text-rose-500' : 'text-slate-900'
                    }`}
                  >
                    {item.stock}
                  </span>
                  <span className='text-[10px] font-black text-slate-400 uppercase'>
                    {item.unit}
                  </span>
                </div>

                {isLow ? (
                  <div className='mt-4 flex items-center gap-2 text-rose-500 bg-rose-50 p-2 rounded-xl'>
                    <AlertTriangle size={14} />
                    <span className='text-[9px] font-black uppercase'>
                      Stock Crítico
                    </span>
                  </div>
                ) : (
                  <div className='mt-4 flex items-center gap-2 text-emerald-500'>
                    <div className='w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse' />
                    <span className='text-[9px] font-black uppercase'>
                      En Existencia
                    </span>
                  </div>
                )}
              </div>
            )
          })}
      </div>

      {/* MODAL */}
      {showAddModal && (
        <div className='fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4'>
          <div className='w-full max-w-md rounded-2xl sm:rounded-[32px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl max-h-[90vh] overflow-y-auto'>
            {/* HEADER */}
            <div className='p-6 flex justify-between items-center border-b border-slate-200 dark:border-slate-800'>
              <h3 className='font-black text-sm uppercase tracking-tight text-slate-800 dark:text-white'>
                Nuevo Insumo
              </h3>

              <button
                onClick={() => setShowAddModal(false)}
                className='p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition'
              >
                <X size={20} />
              </button>
            </div>

            {/* FORMULARIO */}
            <form onSubmit={addItem} className='p-6 sm:p-8 space-y-5'>
              {/* NOMBRE */}
              <input
                required
                placeholder='Nombre del material'
                className='w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold'
                value={newItem.name}
                onChange={(e) =>
                  setNewItem({ ...newItem, name: e.target.value })
                }
              />

              {/* CATEGORIA */}
              <select
                className='w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold'
                value={newItem.category}
                onChange={(e) =>
                  setNewItem({ ...newItem, category: e.target.value })
                }
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>

              {/* STOCK */}
              <input
                type='number'
                placeholder='Cantidad en stock'
                className='w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold'
                value={newItem.stock}
                onChange={(e) =>
                  setNewItem({ ...newItem, stock: Number(e.target.value) })
                }
              />

              {/* STOCK MINIMO */}
              <input
                type='number'
                placeholder='Stock mínimo'
                className='w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold'
                value={newItem.min}
                onChange={(e) =>
                  setNewItem({ ...newItem, min: Number(e.target.value) })
                }
              />

              {/* UNIDAD */}
              <input
                placeholder='Unidad (ej: piezas, cajas, ml)'
                className='w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold'
                value={newItem.unit}
                onChange={(e) =>
                  setNewItem({ ...newItem, unit: e.target.value })
                }
              />

              {/* BOTON */}
              <button
                type='submit'
                className='w-full py-4 rounded-2xl text-xs font-black uppercase bg-blue-600 text-white hover:bg-blue-500 transition-all'
              >
                Añadir al Inventario
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
