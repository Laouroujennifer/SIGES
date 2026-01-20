

import { ChevronLeft, ChevronRight, Download } from 'lucide-react'
import { DashboardLayout } from '../components/DashboardLayout'
export function SchedulePage() {
  return (
    <DashboardLayout role="admin">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Emploi du Temps</h1>
          <p className="text-gray-500">Gestion des horaires par classe</p>
        </div>
        <div className="flex gap-3">
          <select className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm">
            <option>Classe CM2</option>
            <option>Classe CM1</option>
          </select>
          <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-50">
            <Download className="h-4 w-4" /> PDF
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <button className="p-1 hover:bg-gray-100 rounded">
            <ChevronLeft className="h-5 w-5 text-gray-500" />
          </button>
          <span className="font-bold text-gray-900">
            Semaine du 23 Octobre 2023
          </span>
          <button className="p-1 hover:bg-gray-100 rounded">
            <ChevronRight className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[800px] grid grid-cols-6 gap-px bg-gray-200">
            {/* Header */}
            <div className="bg-gray-50 p-4 text-center text-sm font-medium text-gray-500">
              Heure
            </div>
            {['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'].map((day) => (
              <div
                key={day}
                className="bg-gray-50 p-4 text-center text-sm font-bold text-gray-900"
              >
                {day}
              </div>
            ))}

            {/* Rows */}
            {[
              '08:00',
              '09:00',
              '10:00',
              '11:00',
              '12:00',
              '14:00',
              '15:00',
              '16:00',
            ].map((time, i) => (
              <>
                <div className="bg-white p-4 text-center text-xs text-gray-500 border-t border-gray-100">
                  {time}
                </div>
                {[1, 2, 3, 4, 5].map((day) => (
                  <div
                    key={`${day}-${i}`}
                    className="bg-white p-2 border-t border-gray-100 min-h-[80px] relative group hover:bg-gray-50"
                  >
                    {/* Mock Events */}
                    {day === 1 && time === '08:00' && (
                      <div className="absolute inset-1 bg-blue-100 text-blue-700 rounded p-2 text-xs">
                        <p className="font-bold">Mathématiques</p>
                        <p>Salle 12</p>
                      </div>
                    )}
                    {day === 2 && time === '10:00' && (
                      <div className="absolute inset-1 bg-orange-100 text-orange-700 rounded p-2 text-xs">
                        <p className="font-bold">Récréation</p>
                      </div>
                    )}
                  </div>
                ))}
              </>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
