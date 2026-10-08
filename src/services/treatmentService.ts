/* =========================
   TRATAMIENTOS DENTALES
========================= */

export const DENTAL_SERVICES = [
  {
    id: 'consulta',
    name: 'Consulta General',
    price: 500,
    color: 'bg-slate-500',
    icon: '🩺',
    description: 'Valoración clínica inicial.',
  },

  {
    id: 'resina',
    name: 'Resina Estética',
    price: 850,
    color: 'bg-blue-500',
    icon: '🦷',
    description: 'Restauración estética para caries.',
  },

  {
    id: 'limpieza',
    name: 'Limpieza Ultrasónica',
    price: 600,
    color: 'bg-emerald-500',
    icon: '✨',
    description: 'Eliminación de sarro y pulido dental.',
  },

  {
    id: 'extraccion',
    name: 'Cirugía / Extracción',
    price: 1200,
    color: 'bg-rose-500',
    icon: '📍',
    description: 'Extracción dental con anestesia local.',
  },

  {
    id: 'ortodoncia',
    name: 'Ajuste de Brackets',
    price: 1500,
    color: 'bg-purple-500',
    icon: '⛓️',
    description: 'Control mensual ortodóntico.',
  },

  {
    id: 'blanqueamiento',
    name: 'Blanqueamiento Dental',
    price: 2500,
    color: 'bg-amber-500',
    icon: '😁',
    description: 'Aclaramiento dental profesional.',
  },

  {
    id: 'endodoncia',
    name: 'Endodoncia',
    price: 3500,
    color: 'bg-red-500',
    icon: '🦷',
    description: 'Tratamiento de conductos.',
  },

  {
    id: 'implante',
    name: 'Implante Dental',
    price: 12000,
    color: 'bg-cyan-500',
    icon: '🔩',
    description: 'Colocación de implante dental.',
  },
]

/* =========================
   OBTENER PRECIO
========================= */

export const getTreatmentPrice = (id: string) => {
  const treatment = DENTAL_SERVICES.find((item) => item.id === id)

  return treatment?.price || 0
}

/* =========================
   OBTENER TRATAMIENTO
========================= */

export const getTreatmentById = (id: string) => {
  return DENTAL_SERVICES.find((item) => item.id === id)
}

/* =========================
   GUARDAR PAGOS
========================= */

export const savePayment = (
  patientId: string,
  patientName: string,
  amount: number,
  treatments: any[],
) => {
  const history = JSON.parse(
    localStorage.getItem('biohealth_payments_history') || '[]',
  )

  const newPayment = {
    id: Date.now().toString(),

    patientId,
    patientName,

    amount: Number(amount) || 0,

    date: new Date().toISOString(),

    status: 'Pagado',

    items: treatments,
  }

  localStorage.setItem(
    'biohealth_payments_history',
    JSON.stringify([...history, newPayment]),
  )
}
