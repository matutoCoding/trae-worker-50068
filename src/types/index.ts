export interface SaltField {
  id: string
  name: string
  area: number
  status: 'active' | 'inactive' | 'maintenance'
  location: string
  contractor?: string
  gridRow: number
  gridCol: number
}

export interface BrinePool {
  id: string
  field_id: string
  name: string
  type: 'primary' | 'secondary' | 'adjustment' | 'crystallization'
  concentration: number
  depth: number
  status: 'filling' | 'evaporating' | 'crystallizing' | 'harvested' | 'empty'
  capacity: number
  currentVolume: number
}

export interface Contract {
  id: string
  field_id: string
  contractor: string
  contractorPhone: string
  startDate: string
  endDate: string
  fee: number
  status: 'active' | 'expired' | 'pending'
}

export interface EvaporationRecord {
  id: string
  pool_id: string
  date: string
  evaporation: number
  temperature: number
  humidity: number
  sunlight: number
  rainfall: number
  windSpeed: number
}

export interface BrineDispatch {
  id: string
  pool_id: string
  date: string
  time: string
  operation: 'intake' | 'discharge' | 'transfer_in' | 'transfer_out'
  volume: number
  concentration: number
  operator: string
  sourcePool?: string
  targetPool?: string
}

export interface HarvestRecord {
  id: string
  pool_id: string
  date: string
  startTime: string
  endTime: string
  quantity: number
  team: string
  equipment: string
  operator: string
}

export interface QualityTest {
  id: string
  harvest_id: string
  sampleDate: string
  testDate: string
  naclContent: number
  moisture: number
  insolubles: number
  calciumSulfate: number
  magnesiumChloride: number
  result: 'pass' | 'fail' | 'pending'
  inspector: string
}

export interface Inventory {
  id: string
  harvest_id: string
  batchNo: string
  location: string
  quantity: number
  status: 'stored' | 'selling' | 'sold'
  inDate: string
}

export interface SalesOrder {
  id: string
  inventory_id: string
  customer: string
  customerContact: string
  quantity: number
  unitPrice: number
  totalAmount: number
  orderDate: string
  deliveryDate: string
  status: 'ordered' | 'delivering' | 'completed' | 'cancelled'
}

export interface Equipment {
  id: string
  name: string
  model: string
  serialNo: string
  type: 'harvester' | 'conveyor' | 'pump' | 'truck' | 'other'
  status: 'working' | 'idle' | 'maintenance' | 'broken'
  purchaseDate: string
  lastMaintenance: string
  nextMaintenance: string
  location: string
  operator: string
  totalHours: number
}

export interface MaintenanceLog {
  id: string
  equipment_id: string
  date: string
  type: 'routine' | 'repair' | 'inspection' | 'overhaul'
  description: string
  technician: string
  cost: number
  duration: number
  parts?: string
}
