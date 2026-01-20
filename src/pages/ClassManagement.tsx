
import { Users, Edit, Trash2, Plus } from 'lucide-react'
import { DashboardLayout } from '../components/DashboardLayout'
const CLASSES = [
  {
    name: 'CI',
    effectif: 45,
    teacher: 'Mme. Koffi',
    room: 'Salle 1',
  },
  {
    name: 'CP',
    effectif: 40,
    teacher: 'M. Mensah',
    room: 'Salle 2',
  },
  {
    name: 'CE1',
    effectif: 42,
    teacher: 'Mme. Tossa',
    room: 'Salle 3',
  },
  {
    name: 'CE2',
    effectif: 38,
    teacher: 'M. Zinsou',
    room: 'Salle 4',
  },
  {
    name: 'CM1',
    effectif: 35,
    teacher: 'M. Alapini',
    room: 'Salle 5',
  },
  {
    name: 'CM2',
    effectif: 32,
    teacher: 'M. Kossi',
    room: 'Salle 6',
  },
]
export function ClassManagement() {
  return (
    <DashboardLayout role="admin">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Gestion des Classes
        </h1>
        <button className="bg-[#0f3d6e] text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-[#0a2a4d]">
          <Plus className="h-4 w-4" /> Nouvelle Classe
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CLASSES.map((cls, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="h-12 w-12 bg-blue-50 text-[#0f3d6e] rounded-lg flex items-center justify-center font-bold text-xl">
                {cls.name}
              </div>
              <div className="flex gap-2">
                <button className="p-1 text-gray-400 hover:text-blue-600">
                  <Edit className="h-4 w-4" />
                </button>
                <button className="p-1 text-gray-400 hover:text-red-600">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <h3 className="text-lg font-bold text-gray-900 mb-1">
              Classe de {cls.name}
            </h3>
            <p className="text-sm text-gray-500 mb-4">{cls.room}</p>

            <div className="space-y-3 pt-4 border-t border-gray-100">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Effectif</span>
                <span className="font-medium text-gray-900 flex items-center gap-1">
                  <Users className="h-3 w-3" /> {cls.effectif} élèves
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Titulaire</span>
                <span className="font-medium text-[#0f3d6e]">
                  {cls.teacher}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  )
}
