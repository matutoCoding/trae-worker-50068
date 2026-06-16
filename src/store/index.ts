import { create } from 'zustand'
import {
  saltFields, brinePools, contracts, evaporationRecords, brineDispatches,
  harvestRecords, qualityTests, inventories, salesOrders, equipments, maintenanceLogs,
  monthlyProduction, fieldProduction,
} from '@/mock'
import type {
  SaltField, BrinePool, Contract, EvaporationRecord, BrineDispatch,
  HarvestRecord, QualityTest, Inventory, SalesOrder, Equipment, MaintenanceLog,
} from '@/types'

interface AppState {
  saltFields: SaltField[]
  brinePools: BrinePool[]
  contracts: Contract[]
  evaporationRecords: EvaporationRecord[]
  brineDispatches: BrineDispatch[]
  harvestRecords: HarvestRecord[]
  qualityTests: QualityTest[]
  inventories: Inventory[]
  salesOrders: SalesOrder[]
  equipments: Equipment[]
  maintenanceLogs: MaintenanceLog[]
  monthlyProduction: { month: string; 产量: number; 销量: number; 蒸发量: number }[]
  fieldProduction: { name: string; 产量: number; 面积: number }[]
  selectedField: string | null
  setSelectedField: (id: string | null) => void
}

export const useAppStore = create<AppState>((set) => ({
  saltFields,
  brinePools,
  contracts,
  evaporationRecords,
  brineDispatches,
  harvestRecords,
  qualityTests,
  inventories,
  salesOrders,
  equipments,
  maintenanceLogs,
  monthlyProduction,
  fieldProduction,
  selectedField: null,
  setSelectedField: (id) => set({ selectedField: id }),
}))
