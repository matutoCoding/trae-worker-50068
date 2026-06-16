import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import AppLayout from '@/components/Layout/AppLayout'
import SaltFields from '@/pages/SaltFields'
import BrineDispatch from '@/pages/BrineDispatch'
import DryingRecords from '@/pages/DryingRecords'
import HarvestStorage from '@/pages/HarvestStorage'
import QualityTest from '@/pages/QualityTest'
import EquipmentMgmt from '@/pages/EquipmentMgmt'
import Statistics from '@/pages/Statistics'

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<SaltFields />} />
          <Route path="/brine" element={<BrineDispatch />} />
          <Route path="/drying" element={<DryingRecords />} />
          <Route path="/harvest" element={<HarvestStorage />} />
          <Route path="/quality" element={<QualityTest />} />
          <Route path="/equipment" element={<EquipmentMgmt />} />
          <Route path="/statistics" element={<Statistics />} />
        </Route>
      </Routes>
    </Router>
  )
}
