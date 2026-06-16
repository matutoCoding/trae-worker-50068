import type {
  SaltField, BrinePool, Contract, EvaporationRecord, BrineDispatch,
  HarvestRecord, QualityTest, Inventory, SalesOrder, Equipment, MaintenanceLog
} from '@/types'

export const saltFields: SaltField[] = [
  { id: 'f1', name: '东场一区', area: 12000, status: 'active', location: '东海岸A区', gridRow: 0, gridCol: 0, contractor: '张建国' },
  { id: 'f2', name: '东场二区', area: 15000, status: 'active', location: '东海岸B区', gridRow: 0, gridCol: 1, contractor: '李明华' },
  { id: 'f3', name: '东场三区', area: 10000, status: 'maintenance', location: '东海岸C区', gridRow: 0, gridCol: 2 },
  { id: 'f4', name: '西场一区', area: 18000, status: 'active', location: '西海岸A区', gridRow: 1, gridCol: 0, contractor: '王德海' },
  { id: 'f5', name: '西场二区', area: 13500, status: 'active', location: '西海岸B区', gridRow: 1, gridCol: 1, contractor: '赵 Salt' },
  { id: 'f6', name: '西场三区', area: 11000, status: 'inactive', location: '西海岸C区', gridRow: 1, gridCol: 2 },
  { id: 'f7', name: '南场一区', area: 16000, status: 'active', location: '南岸A区', gridRow: 2, gridCol: 0, contractor: '陈海波' },
  { id: 'f8', name: '南场二区', area: 14500, status: 'active', location: '南岸B区', gridRow: 2, gridCol: 1, contractor: '刘文涛' },
  { id: 'f9', name: '北场一区', area: 9500, status: 'active', location: '北岸A区', gridRow: 2, gridCol: 2, contractor: '孙云飞' },
]

export const brinePools: BrinePool[] = [
  { id: 'p1', field_id: 'f1', name: '东场一初级池1号', type: 'primary', concentration: 5.2, depth: 0.35, status: 'evaporating', capacity: 5000, currentVolume: 4200 },
  { id: 'p2', field_id: 'f1', name: '东场一初级池2号', type: 'primary', concentration: 6.8, depth: 0.30, status: 'evaporating', capacity: 5000, currentVolume: 3800 },
  { id: 'p3', field_id: 'f1', name: '东场一次级池1号', type: 'secondary', concentration: 12.5, depth: 0.28, status: 'evaporating', capacity: 3000, currentVolume: 2600 },
  { id: 'p4', field_id: 'f1', name: '东场一调节池', type: 'adjustment', concentration: 20.1, depth: 0.25, status: 'evaporating', capacity: 2000, currentVolume: 1800 },
  { id: 'p5', field_id: 'f1', name: '东场一结晶池1号', type: 'crystallization', concentration: 32.5, depth: 0.15, status: 'crystallizing', capacity: 1500, currentVolume: 1200 },
  { id: 'p6', field_id: 'f1', name: '东场一结晶池2号', type: 'crystallization', concentration: 34.8, depth: 0.10, status: 'harvested', capacity: 1500, currentVolume: 0 },
  { id: 'p7', field_id: 'f2', name: '东场二初级池1号', type: 'primary', concentration: 4.5, depth: 0.40, status: 'filling', capacity: 6000, currentVolume: 5500 },
  { id: 'p8', field_id: 'f2', name: '东场二次级池1号', type: 'secondary', concentration: 14.2, depth: 0.26, status: 'evaporating', capacity: 3500, currentVolume: 3000 },
  { id: 'p9', field_id: 'f2', name: '东场二结晶池1号', type: 'crystallization', concentration: 33.2, depth: 0.12, status: 'crystallizing', capacity: 1800, currentVolume: 1400 },
  { id: 'p10', field_id: 'f4', name: '西场一初级池1号', type: 'primary', concentration: 5.8, depth: 0.32, status: 'evaporating', capacity: 7000, currentVolume: 6200 },
]

export const contracts: Contract[] = [
  { id: 'c1', field_id: 'f1', contractor: '张建国', contractorPhone: '138****1234', startDate: '2024-01-01', endDate: '2026-12-31', fee: 360000, status: 'active' },
  { id: 'c2', field_id: 'f2', contractor: '李明华', contractorPhone: '139****5678', startDate: '2024-03-15', endDate: '2027-03-14', fee: 450000, status: 'active' },
  { id: 'c3', field_id: 'f4', contractor: '王德海', contractorPhone: '137****9012', startDate: '2023-06-01', endDate: '2026-05-31', fee: 540000, status: 'active' },
  { id: 'c4', field_id: 'f5', contractor: '赵 Salt', contractorPhone: '136****3456', startDate: '2025-01-01', endDate: '2027-12-31', fee: 405000, status: 'active' },
  { id: 'c5', field_id: 'f7', contractor: '陈海波', contractorPhone: '135****7890', startDate: '2024-09-01', endDate: '2026-08-31', fee: 480000, status: 'active' },
  { id: 'c6', field_id: 'f8', contractor: '刘文涛', contractorPhone: '134****2345', startDate: '2023-11-15', endDate: '2025-11-14', fee: 435000, status: 'expired' },
  { id: 'c7', field_id: 'f9', contractor: '孙云飞', contractorPhone: '133****6789', startDate: '2025-02-01', endDate: '2028-01-31', fee: 285000, status: 'active' },
]

function generateEvaporationRecords(): EvaporationRecord[] {
  const records: EvaporationRecord[] = []
  const pools = ['p1', 'p2', 'p3', 'p5', 'p7', 'p8', 'p9', 'p10']
  const now = new Date()
  let id = 1
  for (let d = 29; d >= 0; d--) {
    const date = new Date(now)
    date.setDate(date.getDate() - d)
    const dateStr = date.toISOString().split('T')[0]
    pools.forEach(pool => {
      records.push({
        id: `e${id++}`,
        pool_id: pool,
        date: dateStr,
        evaporation: +(4 + Math.random() * 6).toFixed(1),
        temperature: +(22 + Math.random() * 12).toFixed(1),
        humidity: +(50 + Math.random() * 30).toFixed(0),
        sunlight: +(4 + Math.random() * 8).toFixed(1),
        rainfall: +(Math.random() > 0.85 ? Math.random() * 20 : 0).toFixed(1),
        windSpeed: +(2 + Math.random() * 6).toFixed(1),
      })
    })
  }
  return records
}
export const evaporationRecords = generateEvaporationRecords()

export const brineDispatches: BrineDispatch[] = [
  { id: 'bd1', pool_id: 'p7', date: '2026-06-15', time: '06:30', operation: 'intake', volume: 800, concentration: 2.8, operator: '调度员甲' },
  { id: 'bd2', pool_id: 'p1', date: '2026-06-15', time: '08:00', operation: 'transfer_out', volume: 500, concentration: 6.2, operator: '调度员甲', targetPool: 'p3' },
  { id: 'bd3', pool_id: 'p3', date: '2026-06-15', time: '08:00', operation: 'transfer_in', volume: 500, concentration: 6.2, operator: '调度员甲', sourcePool: 'p1' },
  { id: 'bd4', pool_id: 'p4', date: '2026-06-15', time: '10:15', operation: 'transfer_out', volume: 300, concentration: 22.5, operator: '调度员乙', targetPool: 'p5' },
  { id: 'bd5', pool_id: 'p5', date: '2026-06-15', time: '10:15', operation: 'transfer_in', volume: 300, concentration: 22.5, operator: '调度员乙', sourcePool: 'p4' },
  { id: 'bd6', pool_id: 'p6', date: '2026-06-14', time: '14:00', operation: 'discharge', volume: 200, concentration: 2.1, operator: '调度员丙' },
  { id: 'bd7', pool_id: 'p8', date: '2026-06-14', time: '09:30', operation: 'transfer_out', volume: 400, concentration: 15.8, operator: '调度员甲', targetPool: 'p9' },
  { id: 'bd8', pool_id: 'p9', date: '2026-06-14', time: '09:30', operation: 'transfer_in', volume: 400, concentration: 15.8, operator: '调度员甲', sourcePool: 'p8' },
  { id: 'bd9', pool_id: 'p10', date: '2026-06-13', time: '07:00', operation: 'intake', volume: 1000, concentration: 3.1, operator: '调度员丁' },
]

export const harvestRecords: HarvestRecord[] = [
  { id: 'h1', pool_id: 'p6', date: '2026-06-14', startTime: '06:00', endTime: '11:30', quantity: 28.5, team: '收盐一组', equipment: '扒盐机1号', operator: '组长甲' },
  { id: 'h2', pool_id: 'p9', date: '2026-06-13', startTime: '05:30', endTime: '12:00', quantity: 35.2, team: '收盐二组', equipment: '扒盐机2号', operator: '组长乙' },
  { id: 'h3', pool_id: 'p5', date: '2026-06-10', startTime: '06:00', endTime: '10:30', quantity: 22.8, team: '收盐一组', equipment: '扒盐机1号', operator: '组长甲' },
  { id: 'h4', pool_id: 'p6', date: '2026-06-05', startTime: '05:30', endTime: '11:00', quantity: 30.1, team: '收盐二组', equipment: '扒盐机2号', operator: '组长乙' },
  { id: 'h5', pool_id: 'p9', date: '2026-06-01', startTime: '06:00', endTime: '12:30', quantity: 38.6, team: '收盐一组', equipment: '扒盐机3号', operator: '组长丙' },
  { id: 'h6', pool_id: 'p5', date: '2026-05-28', startTime: '05:30', endTime: '10:00', quantity: 25.3, team: '收盐三组', equipment: '扒盐机1号', operator: '组长甲' },
]

export const qualityTests: QualityTest[] = [
  { id: 'q1', harvest_id: 'h1', sampleDate: '2026-06-14', testDate: '2026-06-14', naclContent: 96.8, moisture: 1.2, insolubles: 0.3, calciumSulfate: 0.85, magnesiumChloride: 0.45, result: 'pass', inspector: '质检员王' },
  { id: 'q2', harvest_id: 'h2', sampleDate: '2026-06-13', testDate: '2026-06-13', naclContent: 97.2, moisture: 1.0, insolubles: 0.2, calciumSulfate: 0.78, magnesiumChloride: 0.42, result: 'pass', inspector: '质检员李' },
  { id: 'q3', harvest_id: 'h3', sampleDate: '2026-06-10', testDate: '2026-06-10', naclContent: 95.8, moisture: 1.6, insolubles: 0.5, calciumSulfate: 1.02, magnesiumChloride: 0.58, result: 'pass', inspector: '质检员王' },
  { id: 'q4', harvest_id: 'h4', sampleDate: '2026-06-05', testDate: '2026-06-05', naclContent: 96.5, moisture: 1.3, insolubles: 0.35, calciumSulfate: 0.92, magnesiumChloride: 0.50, result: 'pass', inspector: '质检员李' },
  { id: 'q5', harvest_id: 'h5', sampleDate: '2026-06-01', testDate: '2026-06-01', naclContent: 94.2, moisture: 2.1, insolubles: 0.8, calciumSulfate: 1.45, magnesiumChloride: 0.85, result: 'fail', inspector: '质检员张' },
  { id: 'q6', harvest_id: 'h6', sampleDate: '2026-05-28', testDate: '2026-05-28', naclContent: 97.0, moisture: 1.1, insolubles: 0.25, calciumSulfate: 0.82, magnesiumChloride: 0.48, result: 'pass', inspector: '质检员王' },
]

export const inventories: Inventory[] = [
  { id: 'i1', harvest_id: 'h1', batchNo: 'YB20260614A01', location: 'A区-1号库', quantity: 28.5, status: 'stored', inDate: '2026-06-14' },
  { id: 'i2', harvest_id: 'h2', batchNo: 'YB20260613A02', location: 'A区-2号库', quantity: 35.2, status: 'stored', inDate: '2026-06-13' },
  { id: 'i3', harvest_id: 'h3', batchNo: 'YB20260610B01', location: 'B区-1号库', quantity: 15.0, status: 'selling', inDate: '2026-06-10' },
  { id: 'i4', harvest_id: 'h4', batchNo: 'YB20260605A03', location: 'A区-3号库', quantity: 30.1, status: 'stored', inDate: '2026-06-05' },
  { id: 'i5', harvest_id: 'h6', batchNo: 'YB20260528B02', location: 'B区-2号库', quantity: 0, status: 'sold', inDate: '2026-05-28' },
]

export const salesOrders: SalesOrder[] = [
  { id: 's1', inventory_id: 'i3', customer: '海天调味食品公司', customerContact: '138****8888', quantity: 7.8, unitPrice: 520, totalAmount: 4056, orderDate: '2026-06-15', deliveryDate: '2026-06-18', status: 'ordered' },
  { id: 's2', inventory_id: 'i5', customer: '本地盐业批发部', customerContact: '139****6666', quantity: 25.3, unitPrice: 480, totalAmount: 12144, orderDate: '2026-06-08', deliveryDate: '2026-06-10', status: 'completed' },
  { id: 's3', inventory_id: 'i3', customer: '远方化工有限公司', customerContact: '137****9999', quantity: 5.0, unitPrice: 550, totalAmount: 2750, orderDate: '2026-06-12', deliveryDate: '2026-06-16', status: 'delivering' },
  { id: 's4', inventory_id: 'i5', customer: '东海食用盐厂', customerContact: '136****7777', quantity: 20.0, unitPrice: 500, totalAmount: 10000, orderDate: '2026-06-02', deliveryDate: '2026-06-05', status: 'completed' },
]

export const equipments: Equipment[] = [
  { id: 'eq1', name: '扒盐机1号', model: 'PSJ-200', serialNo: 'PSJ20230101', type: 'harvester', status: 'working', purchaseDate: '2023-01-15', lastMaintenance: '2026-05-20', nextMaintenance: '2026-06-20', location: '东场一区', operator: '张师傅', totalHours: 1280 },
  { id: 'eq2', name: '扒盐机2号', model: 'PSJ-200', serialNo: 'PSJ20230102', type: 'harvester', status: 'idle', purchaseDate: '2023-01-15', lastMaintenance: '2026-06-01', nextMaintenance: '2026-07-01', location: '设备停放场', operator: '李师傅', totalHours: 1150 },
  { id: 'eq3', name: '扒盐机3号', model: 'PSJ-300', serialNo: 'PSJ20240201', type: 'harvester', status: 'maintenance', purchaseDate: '2024-02-20', lastMaintenance: '2026-06-14', nextMaintenance: '2026-06-28', location: '维修车间', operator: '王师傅', totalHours: 860 },
  { id: 'eq4', name: '传送带A线', model: 'SSD-15', serialNo: 'SSD20220501', type: 'conveyor', status: 'working', purchaseDate: '2022-05-10', lastMaintenance: '2026-05-15', nextMaintenance: '2026-06-15', location: 'A区仓库', operator: '赵师傅', totalHours: 2400 },
  { id: 'eq5', name: '抽水泵1号', model: 'CSB-100', serialNo: 'CSB20230601', type: 'pump', status: 'working', purchaseDate: '2023-06-08', lastMaintenance: '2026-04-10', nextMaintenance: '2026-07-10', location: '东场纳潮站', operator: '刘师傅', totalHours: 680 },
  { id: 'eq6', name: '抽水泵2号', model: 'CSB-100', serialNo: 'CSB20230602', type: 'pump', status: 'broken', purchaseDate: '2023-06-08', lastMaintenance: '2026-03-15', nextMaintenance: '2026-06-15', location: '西场纳潮站', operator: '孙师傅', totalHours: 720 },
  { id: 'eq7', name: '运盐卡车1号', model: 'DFL-320', serialNo: 'DFL20230801', type: 'truck', status: 'working', purchaseDate: '2023-08-20', lastMaintenance: '2026-05-28', nextMaintenance: '2026-06-28', location: '停车场', operator: '周师傅', totalHours: 960 },
  { id: 'eq8', name: '运盐卡车2号', model: 'DFL-320', serialNo: 'DFL20230802', type: 'truck', status: 'idle', purchaseDate: '2023-08-20', lastMaintenance: '2026-06-05', nextMaintenance: '2026-07-05', location: '停车场', operator: '吴师傅', totalHours: 890 },
]

export const maintenanceLogs: MaintenanceLog[] = [
  { id: 'ml1', equipment_id: 'eq3', date: '2026-06-14', type: 'repair', description: '更换扒盐链条，修复液压系统漏油', technician: '机械师陈工', cost: 3800, duration: 8, parts: '扒盐链条1套、液压密封件4件' },
  { id: 'ml2', equipment_id: 'eq1', date: '2026-05-20', type: 'routine', description: '常规保养：更换机油、滤芯，润滑传动部件', technician: '机械师陈工', cost: 1200, duration: 4, parts: '机油20L、机油滤芯1个' },
  { id: 'ml3', equipment_id: 'eq6', date: '2026-06-12', type: 'inspection', description: '水泵异响检查，发现轴承磨损待更换', technician: '机械师李工', cost: 0, duration: 2 },
  { id: 'ml4', equipment_id: 'eq4', date: '2026-05-15', type: 'routine', description: '传送带保养：张紧度调整、滚筒润滑', technician: '机械师王工', cost: 800, duration: 3, parts: '润滑脂5kg' },
  { id: 'ml5', equipment_id: 'eq7', date: '2026-05-28', type: 'overhaul', description: '卡车二级维护：发动机检修、刹车系统更换', technician: '汽修厂张工', cost: 8500, duration: 16, parts: '刹车片4套、发动机滤芯1套、变速箱油15L' },
]

export const monthlyProduction = [
  { month: '1月', 产量: 420, 销量: 385, 蒸发量: 132 },
  { month: '2月', 产量: 380, 销量: 350, 蒸发量: 125 },
  { month: '3月', 产量: 520, 销量: 490, 蒸发量: 168 },
  { month: '4月', 产量: 610, 销量: 580, 蒸发量: 195 },
  { month: '5月', 产量: 720, 销量: 685, 蒸发量: 228 },
  { month: '6月', 产量: 780, 销量: 620, 蒸发量: 255 },
  { month: '7月', 产量: 680, 销量: 700, 蒸发量: 215 },
  { month: '8月', 产量: 650, 销量: 640, 蒸发量: 205 },
  { month: '9月', 产量: 580, 销量: 560, 蒸发量: 182 },
  { month: '10月', 产量: 490, 销量: 475, 蒸发量: 155 },
  { month: '11月', 产量: 410, 销量: 400, 蒸发量: 128 },
  { month: '12月', 产量: 360, 销量: 380, 蒸发量: 105 },
]

export const fieldProduction = [
  { name: '东场一区', 产量: 185, 面积: 1.2 },
  { name: '东场二区', 产量: 210, 面积: 1.5 },
  { name: '西场一区', 产量: 245, 面积: 1.8 },
  { name: '西场二区', 产量: 195, 面积: 1.35 },
  { name: '南场一区', 产量: 225, 面积: 1.6 },
  { name: '南场二区', 产量: 198, 面积: 1.45 },
  { name: '北场一区', 产量: 142, 面积: 0.95 },
]
