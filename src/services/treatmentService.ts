export const savePayment = (
  patientId: string,
  amount: number,
  treatments: any
) => {
  const history = JSON.parse(
    localStorage.getItem('biohealth_payments_history') || '[]'
  )
  const newPayment = {
    id: Date.now().toString(),
    patientId,
    amount,
    date: new Date().toISOString(),
    status: 'Pagado',
    items: treatments,
  }
  localStorage.setItem(
    'biohealth_payments_history',
    JSON.stringify([...history, newPayment])
  )
}
export const DENTAL_SERVICES = [
  {
    id: 'resina',
    name: 'Resina Estética',
    price: 850,
    color: 'bg-blue-500',
    icon: '🦷',
    description: 'Restauración de alta estética para caries.',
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
    description: 'Remoción de piezas con anestesia local.',
  },
  {
    id: 'ortodoncia',
    name: 'Ajuste de Brackets',
    price: 1500,
    color: 'bg-purple-500',
    icon: '⛓️',
    description: 'Control mensual de tratamiento ortodóntico.',
  },
]
