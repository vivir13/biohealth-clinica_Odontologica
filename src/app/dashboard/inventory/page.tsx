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
    active: 'text-blue-600 bg-blue-50',
  },
  {
    id: 'resinas',
    name: 'Resinas',
    icon: FlaskConical,
    activeClass: 'text-purple-600 bg-purple-50',
  },
  {
    id: 'bioseguridad',
    name: 'Protección',
    icon: ShieldCheck,
    activeClass: 'text-emerald-600 bg-emerald-50',
  },
  {
    id: 'otros',
    name: 'Otros',
    icon: Box,
    activeClass: 'text-slate-600 bg-slate-100',
  },
]

export default function InventoryPage() {
  const [inventory, setInventory] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('all')

  const [newItem, setNewItem] = useState({
    name: '',
    category: 'otros',
    stock: 0,
    min: 5,
    unit: 'unidades',
  })

  /* ===================== LOAD ===================== */
  useEffect(() => {
    fetchInventory()
  }, [])

  const fetchInventory = async () => {
    try {
      const res = await fetch('/api/inventory')
      const data = await res.json()

      console.log('INVENTORY =>', data)

      setInventory(data || [])
    } catch (error) {
      console.error(error)
    }
  }

  /* ===================== CREATE ===================== */
  const addItem = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      if (!newItem.name.trim()) {
        alert('Escribe un nombre')
        return
      }

      await fetch('/api/inventory', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newItem),
      })

      await fetchInventory()

      setShowAddModal(false)

      setNewItem({
        name: '',
        category: 'otros',
        stock: 0,
        min: 5,
        unit: 'unidades',
      })
    } catch (error) {
      console.error(error)
      alert('Error creando producto')
    }
  }

  /* ===================== DELETE ===================== */
  const deleteItem = async (id: string) => {
    if (!confirm('¿Eliminar material?')) return

    try {
      await fetch(`/api/inventory/${id}`, {
        method: 'DELETE',
      })

      setInventory(inventory.filter((i) => i.id !== id))
    } catch (error) {
      console.error(error)
      alert('Error eliminando')
    }
  }

  /* ===================== PDF ===================== */
  const generateOrder = () => {
    const doc = new jsPDF()

    const lowStock = inventory.filter((i) => i.stock <= i.min)

    if (lowStock.length === 0) {
      alert('✅ Todo el inventario está completo')
      return
    }

    doc.setFontSize(20)
    doc.text('ORDEN DE COMPRA', 14, 20)

    autoTable(doc, {
      head: [['Producto', 'Stock', 'Mínimo', 'Unidad']],
      body: lowStock.map((i) => [i.name, i.stock, i.min, i.unit]),
      startY: 30,
    })

    doc.save('Orden_Clinica.pdf')
  }

  /* ===================== FILTERS ===================== */
  const filteredInventory = inventory.filter((i) => {
    const matchesSearch = (i.name || '')
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesCategory =
      selectedCategory === 'all' || i.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  return (
    <div className='px-4 py-6 sm:p-8 max-w-7xl mx-auto space-y-6'>
      {/* ================= HEADER ================= */}
      <div className='flex flex-col md:flex-row justify-between gap-4'>
        <div>
          <h1 className='text-3xl font-black uppercase italic tracking-tight'>
            Inventario Clínico
          </h1>

          <p className='text-slate-500 mt-1'>
            Control de materiales odontológicos
          </p>
        </div>

        <div className='flex gap-3'>
          <button
            onClick={generateOrder}
            className='
              bg-white text-slate-700 border border-slate-300
              hover:bg-slate-100

              dark:bg-slate-800 dark:text-white dark:border-slate-700
              dark:hover:bg-slate-900

              px-4 py-3 rounded-2xl shadow-sm
              transition flex items-center gap-2
            '
          >
            <FileText size={18} />
            PDF
          </button>

          <button
            onClick={() => setShowAddModal(true)}
            className='bg-blue-600 hover:bg-blue-500 text-white px-5 py-3 rounded-2xl shadow-lg transition flex items-center gap-2'
          >
            <Plus size={18} />
            Agregar
          </button>
        </div>
      </div>

      {/* ================= SEARCH ================= */}
      <div className='bg-white border rounded-3xl p-4 shadow-sm'>
        <div className='relative'>
          <Search
            size={18}
            className='absolute left-3 top-1/2 -translate-y-1/2 text-slate-400'
          />

          <input
            placeholder='Buscar material...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className='
              w-full pl-10 pr-4 py-3
              rounded-2xl
              border border-slate-200
              outline-none
              focus:ring-2 focus:ring-blue-500
            '
          />
        </div>
      </div>

      {/* ================= CATEGORIES ================= */}
      <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
        <button
          onClick={() => setSelectedCategory('all')}
          className={`
    p-4 rounded-2xl border text-left transition shadow-sm

    ${
      selectedCategory === 'all'
        ? `
          border-blue-500 bg-blue-50 text-blue-700
          dark:bg-blue-500/20 dark:border-blue-500 dark:text-blue-300
        `
        : `
          bg-white text-slate-800 border-slate-200
          hover:bg-slate-50

          dark:bg-slate-900
          dark:text-slate-100
          dark:border-slate-700
          dark:hover:bg-slate-800
        `
    }
  `}
        >
          <p className='font-bold'>Todos</p>
        </button>

        {CATEGORIES.map((cat) => {
          const Icon = cat.icon

          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`
    p-4 rounded-2xl border transition text-left
    shadow-sm

    ${
      selectedCategory === cat.id
        ? cat.activeClass
        : `
          bg-white text-slate-800 border-slate-200
          hover:bg-slate-50

          dark:bg-slate-900
          dark:text-slate-100
          dark:border-slate-700
          dark:hover:bg-slate-800
        `
    }
  `}
            >
              <div className='flex items-center gap-2'>
                <Icon
                  size={20}
                  className='text-slate-700 dark:text-slate-200'
                />

                <p className='font-bold text-base'>{cat.name}</p>
              </div>
            </button>
          )
        })}
      </div>

      {/* ================= GRID ================= */}
      <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5'>
        {filteredInventory.map((item) => {
          const isLow = item.stock <= item.min

          const percent = Math.min((item.stock / item.min) * 100, 100)

          return (
            <div
              key={item.id}
              className='bg-white dark:bg-slate-900
  border border-slate-200 dark:border-slate-700
  rounded-3xl
  p-5
  shadow-sm hover:shadow-md
  transition'
            >
              {/* TOP */}
              <div className='flex justify-between items-start'>
                <div>
                  <h3 className='font-black text-lg text-slate-900 dark:text-white'>
                    {item.name}
                  </h3>

                  <p className='text-sm text-slate-500 dark:text-slate-400 capitalize'>
                    {item.category}
                  </p>
                </div>

                <button
                  onClick={() => deleteItem(item.id)}
                  className=' bg-red-50 dark:bg-red-500/10
  text-red-500 dark:text-red-400
  p-2 rounded-xl
  hover:bg-red-100 dark:hover:bg-red-500/20
  transition'
                >
                  <Trash2 size={16} />
                </button>
              </div>

              {/* STOCK */}
              <div className='mt-6 space-y-2'>
                <div className='flex justify-between text-sm text-slate-700 dark:text-slate-300'>
                  <span>Stock</span>

                  <span className='font-bold'>
                    {item.stock} {item.unit}
                  </span>
                </div>

                {/* PROGRESS */}
                <div className='h-3  bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden'>
                  <div
                    style={{
                      width: `${percent}%`,
                    }}
                    className={`
                      h-full rounded-full transition-all
                      ${isLow ? 'bg-red-500' : 'bg-emerald-500'}
                    `}
                  />
                </div>

                {/* ALERT */}
                {isLow && (
                  <div className='flex items-center gap-2 text-red-500 text-sm mt-3'>
                    <AlertTriangle size={16} />
                    Stock bajo
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* EMPTY */}
      {filteredInventory.length === 0 && (
        <div
          className='
    bg-white dark:bg-slate-900
    border border-slate-200 dark:border-slate-700
    rounded-3xl p-10 text-center
  '
        >
          <Box
            className='mx-auto text-slate-300 dark:text-slate-600'
            size={50}
          />

          <h3 className='font-bold mt-4 text-slate-800 dark:text-white'>
            No hay materiales
          </h3>

          <p className='text-slate-500 dark:text-slate-400 text-sm mt-1'>
            Agrega tu primer producto al inventario
          </p>
        </div>
      )}

      {/* ================= MODAL ================= */}
      {showAddModal && (
        <div className='fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex justify-center items-center p-4'>
          <form
            onSubmit={addItem}
            className='
            w-full max-w-md
  bg-white dark:bg-slate-900
  border border-slate-200 dark:border-slate-700
  rounded-3xl
  shadow-2xl
  p-6
  space-y-5
            '
          >
            {/* HEADER */}
            <div className='flex justify-between items-center'>
              <h2 className='text-3xl font-black uppercase italic text-slate-900 dark:text-white'>
                Nuevo Material
              </h2>

              <button
                type='button'
                onClick={() => setShowAddModal(false)}
                className=' p-2 rounded-xl
  hover:bg-slate-100 dark:hover:bg-slate-800
  text-slate-600 dark:text-slate-300'
              >
                <X size={18} />
              </button>
            </div>

            {/* NAME */}
            <div>
              <label className='text-sm font-bold text-slate-700 dark:text-slate-200'>
                Nombre
              </label>

              <input
                required
                value={newItem.name}
                onChange={(e) =>
                  setNewItem({
                    ...newItem,
                    name: e.target.value,
                  })
                }
                placeholder='Ej: Lidocaína'
                className='
                  mt-1 w-full px-4 py-3
                  border rounded-2xl
                  outline-none
                  focus:ring-2 focus:ring-blue-500
                '
              />
            </div>

            {/* CATEGORY */}
            <div>
              <label className='text-sm font-bold text-slate-700 dark:text-slate-200'>
                Categoría
              </label>

              <select
                value={newItem.category}
                onChange={(e) =>
                  setNewItem({
                    ...newItem,
                    category: e.target.value,
                  })
                }
                className='
                  mt-1 w-full px-4 py-3
                  border rounded-2xl
                  outline-none
                '
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* STOCK */}
            <div className='grid grid-cols-2 gap-3'>
              <div>
                <label className='text-sm font-bold text-slate-700 dark:text-slate-200'>
                  Stock
                </label>

                <input
                  type='number'
                  value={newItem.stock}
                  onChange={(e) =>
                    setNewItem({
                      ...newItem,
                      stock: Number(e.target.value),
                    })
                  }
                  className='
                    mt-1 w-full px-4 py-3
                    border rounded-2xl
                  '
                />
              </div>

              <div>
                <label className='text-sm font-bold text-slate-700 dark:text-slate-200'>
                  Mínimo
                </label>

                <input
                  type='number'
                  value={newItem.min}
                  onChange={(e) =>
                    setNewItem({
                      ...newItem,
                      min: Number(e.target.value),
                    })
                  }
                  className='
                    mt-1 w-full px-4 py-3
                    border rounded-2xl
                  '
                />
              </div>
            </div>

            {/* UNIT */}
            <div>
              <label className='text-sm font-bold text-slate-700 dark:text-slate-200'>
                Unidad
              </label>

              <input
                value={newItem.unit}
                onChange={(e) =>
                  setNewItem({
                    ...newItem,
                    unit: e.target.value,
                  })
                }
                placeholder='Ej: cajas'
                className='
                  mt-1 w-full px-4 py-3
                  border rounded-2xl
                '
              />
            </div>

            {/* BUTTON */}
            <button
              type='submit'
              className='
                w-full py-3
                rounded-2xl
                bg-blue-600
                hover:bg-blue-500
                text-white
                font-bold
                transition
              '
            >
              Guardar Material
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
