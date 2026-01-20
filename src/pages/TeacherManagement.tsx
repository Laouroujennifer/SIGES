

import { Mail, Phone, MoreHorizontal, Plus } from 'lucide-react'
import { DashboardLayout } from '../components/DashboardLayout'
const TEACHERS = [
  {
    name: 'Kossi Jean',
    classe: 'CM2',
    email: 'kossi.j@ecole.bj',
    phone: '+229 97 00 00 01',
    status: 'Présent',
  },
  {
    name: 'Tossa Marie',
    classe: 'CE1',
    email: 'tossa.m@ecole.bj',
    phone: '+229 97 00 00 02',
    status: 'Présent',
  },
  {
    name: 'Mensah Paul',
    classe: 'CP',
    email: 'mensah.p@ecole.bj',
    phone: '+229 97 00 00 03',
    status: 'Absent',
  },
]
export function TeacherManagement() {
  return (
    <DashboardLayout role="admin">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Corps Enseignant</h1>
        <button className="bg-[#0f3d6e] text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-[#0a2a4d]">
          <Plus className="h-4 w-4" /> Ajouter un Enseignant
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-100">
            <tr>
              <th className="px-6 py-4">Enseignant</th>
              <th className="px-6 py-4">Classe Attribuée</th>
              <th className="px-6 py-4">Contact</th>
              <th className="px-6 py-4">Statut</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {TEACHERS.map((teacher, idx) => (
              <tr key={idx} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-600">
                      {teacher.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {teacher.name}
                      </p>
                      <p className="text-xs text-gray-500">Titulaire</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="bg-blue-50 text-[#0f3d6e] px-2 py-1 rounded text-xs font-bold">
                    {teacher.classe}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Mail className="h-3 w-3" /> {teacher.email}
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Phone className="h-3 w-3" /> {teacher.phone}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${teacher.status === 'Présent' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
                  >
                    {teacher.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-gray-400 hover:text-gray-600">
                    <MoreHorizontal className="h-5 w-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  )
}
