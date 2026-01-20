import { DashboardLayout } from '../components/DashboardLayout'
import { Users, TrendingUp,  UserCheck } from 'lucide-react'
import { StatCard } from '../components/StatCard'

export function TeacherClassPage() {
  return (
    <DashboardLayout role="teacher">
      <div className="mb-8 text-left">
        <h1 className="text-2xl font-black text-[#0f3d6e]">Ma Classe : CM1 / B</h1>
        <p className="text-gray-500 font-medium">Année Scolaire 2024 - 2025</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <StatCard title="Effectif" value="26" icon={Users} iconColor="bg-blue-500" trend="14G / 12F" />
        <StatCard title="Moyenne" value="13.8" icon={TrendingUp} iconColor="bg-green-500" trend="+0.5 pts" />
        <StatCard title="Présence" value="24/26" icon={UserCheck} iconColor="bg-orange-500" trend="2 absents" />
      </div>

      <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 p-8 text-left">
        <h2 className="text-lg font-black text-[#0f3d6e] mb-8 uppercase text-xs tracking-widest border-b pb-4">
          Liste nominative des élèves
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="flex items-center justify-between p-5 bg-gray-50/50 border border-gray-100 rounded-[24px] hover:bg-white hover:shadow-md transition-all group">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-white shadow-sm flex items-center justify-center font-black text-[#0f3d6e] border border-gray-100 group-hover:bg-[#0f3d6e] group-hover:text-white transition-colors">
                  {i}
                </div>
                <div>
                  <p className="font-bold text-gray-900">AVAVI Gildéric {i}</p>
                  <p className="text-[10px] text-blue-400 font-bold uppercase tracking-tighter">Mat: 145368{i}</p>
                </div>
              </div>
              <div className="h-3 w-3 bg-green-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}