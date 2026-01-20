

import { FileText, Download } from 'lucide-react'
import { DashboardLayout } from '../components/DashboardLayout'
export function ReportsPage() {
  return (
    <DashboardLayout role="admin">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Bulletins & Rapports
        </h1>
        <p className="text-gray-500">
          Génération et archivage des documents scolaires
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
        <div className="flex flex-wrap gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Classe
            </label>
            <select className="border border-gray-200 rounded-lg px-4 py-2 w-40">
              <option>CM2</option>
              <option>CM1</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Période
            </label>
            <select className="border border-gray-200 rounded-lg px-4 py-2 w-40">
              <option>1er Trimestre</option>
              <option>2ème Trimestre</option>
            </select>
          </div>
          <button className="bg-[#0f3d6e] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#0a2a4d]">
            Générer les bulletins
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="bg-red-100 p-3 rounded-lg text-red-600">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <p className="font-bold text-gray-900">Bulletin T1</p>
                <p className="text-sm text-gray-500">AVAVI Gildéric</p>
              </div>
            </div>
            <button className="text-gray-400 hover:text-[#0f3d6e]">
              <Download className="h-5 w-5" />
            </button>
          </div>
        ))}
      </div>
    </DashboardLayout>
  )
}
