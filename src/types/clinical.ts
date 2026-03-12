export type ToothStatus = 'healthy' | 'cavity' | 'filling' | 'missing'

export interface ToothData {
  id: number
  status: ToothStatus
  notes?: string
}

export interface ClinicalRecord {
  patientId: string
  diagnoses: ToothData[]
  lastUpdate: string
}
export interface Appointment {
  id: string
  patientId: string
  patientName: string
  date: string // Formato YYYY-MM-DD
  time: string // Formato HH:mm
  type: 'Limpieza' | 'Extracción' | 'Caries' | 'Ortodoncia' | 'Consulta'
  status: 'Pendiente' | 'Completada' | 'Cancelada'
}
