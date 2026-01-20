import { DashboardLayout } from '../components/DashboardLayout'
import { Search, Eye } from 'lucide-react'
import { Link } from 'react-router-dom'

export function TeacherStudentsPage() {
  return (
    <DashboardLayout role="teacher">
      <div className="mb-8 text-left">
        <h1 className="text-2xl font-black text-[#0f3d6e]">Mes Élèves</h1>
        <p className="text-gray-500 font-medium">Classe CM1 / B • 26 élèves inscrits</p>
      </div>

      <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50/30">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300" />
            <input
              type="text"
              placeholder="Rechercher un élève de ma classe..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-xl text-sm focus:ring-2 focus:ring-[#0f3d6e] outline-none font-medium"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50/50 text-[#0f3d6e] font-black uppercase text-[10px] tracking-widest">
              <tr>
                <th className="px-8 py-5">Nom & Prénoms</th>
                <th className="px-8 py-5 text-center">Moyenne</th>
                <th className="px-8 py-5 text-center">Absences</th>
                <th className="px-8 py-5">Statut</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[1, 2, 3, 4, 5].map((i) => (
                <tr key={i} className="group hover:bg-blue-50/30 transition-all">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-2xl bg-blue-100 text-[#0f3d6e] flex items-center justify-center font-black text-xs">
                        AD
                      </div>
                      <span className="font-bold text-gray-900 group-hover:text-[#0f3d6e]">
                        AVAVI Gildéric Donald {i}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-center font-black text-blue-600">
                    14.5/20
                  </td>
                  <td className="px-8 py-5 text-center font-bold text-orange-500">
                    02
                  </td>
                  <td className="px-8 py-5">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[10px] font-black uppercase">
                      Présent
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <Link to="/dashboard/teacher/grades" className="p-2 inline-block bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-[#0f3d6e] shadow-sm">
                      <Eye className="h-4 w-4" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  )
}