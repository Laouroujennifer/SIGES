
import { Download } from 'lucide-react'
import { DashboardLayout } from '../components/DashboardLayout'
export function ParentSchedulePage() {
  return (
    <DashboardLayout role="parent">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Emploi du Temps</h1>
          <p className="text-gray-500">
            Classe CM1 • Semaine du 23 Octobre 2023
          </p>
        </div>
        <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-50">
          <Download className="h-4 w-4" /> Télécharger PDF
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[800px] grid grid-cols-6 gap-px bg-gray-200">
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

            {[
              '08:00',
              '09:00',
              '10:00',
              '11:00',
              '14:00',
              '15:00',
              '16:00',
            ].map((time, i) => (
              <>
                <div className="bg-white p-4 text-center text-xs text-gray-500">
                  {time}
                </div>
                {[1, 2, 3, 4, 5].map((day) => (
                  <div
                    key={`${day}-${i}`}
                    className="bg-white p-2 min-h-[80px] relative"
                  >
                    {day === 1 && time === '08:00' && (
                      <div className="absolute inset-1 bg-blue-100 text-blue-700 rounded p-2 text-xs">
                        <p className="font-bold">Mathématiques</p>
                        <p>M. Kossi</p>
                      </div>
                    )}
                    {day === 2 && time === '10:00' && (
                      <div className="absolute inset-1 bg-orange-100 text-orange-700 rounded p-2 text-xs">
                        <p className="font-bold">Récréation</p>
                      </div>
                    )}
                    {day === 3 && time === '08:00' && (
                      <div className="absolute inset-1 bg-green-100 text-green-700 rounded p-2 text-xs">
                        <p className="font-bold">Français</p>
                        <p>M. Kossi</p>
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
