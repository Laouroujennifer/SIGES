import { useState } from 'react'
import { DashboardLayout } from '../components/DashboardLayout'// Correction du module
import {
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  Plus,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const MOCK_STUDENTS = [
  {
    id: 1,
    matricule: '2023-001',
    nom: 'AVAVI',
    prenom: 'Gildéric',
    classe: 'CM1',
    statut: 'Actif',
    moyenne: 14.5,
  },
  {
    id: 2,
    matricule: '2023-002',
    nom: 'TOSSA',
    prenom: 'Astrid',
    classe: 'CM2',
    statut: 'Actif',
    moyenne: 16.2,
  },
  {
    id: 3,
    matricule: '2023-003',
    nom: 'DOSSOU',
    prenom: 'Jean',
    classe: 'CP',
    statut: 'En retard',
    moyenne: 11.0,
  },
  {
    id: 4,
    matricule: '2023-004',
    nom: 'KODJO',
    prenom: 'Marie',
    classe: 'CE1',
    statut: 'Actif',
    moyenne: 13.8,
  },
  {
    id: 5,
    matricule: '2023-005',
    nom: 'ALAPINI',
    prenom: 'Paul',
    classe: 'CM1',
    statut: 'Inactif',
    moyenne: 0,
  },
]

export function StudentTable() {
  const [searchTerm, setSearchTerm] = useState('')
  
  const filteredStudents = MOCK_STUDENTS.filter(
    (s) =>
      s.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.prenom.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <DashboardLayout role="admin">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4 text-left">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Gestion des Élèves
          </h1>
          <p className="text-gray-500">
            {filteredStudents.length} élèves inscrits
          </p>
        </div>
        <Link
          to="/dashboard/admin/enrollment"
          className="bg-[#0f3d6e] text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-[#0a2a4d] transition-colors"
        >
          <Plus className="h-4 w-4" /> Nouvelle Inscription
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Filters */}
        <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par nom, prénom..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0f3d6e]"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 focus:outline-none">
              <option>Toutes les classes</option>
              <option>CI</option>
              <option>CP</option>
              <option>CE1</option>
              <option>CE2</option>
              <option>CM1</option>
              <option>CM2</option>
            </select>
            <button className="border border-gray-200 p-2 rounded-lg hover:bg-gray-50 text-gray-600">
              <Filter className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Matricule</th>
                <th className="px-6 py-4">Nom & Prénoms</th>
                <th className="px-6 py-4">Classe</th>
                <th className="px-6 py-4">Moyenne</th>
                <th className="px-6 py-4">Statut</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredStudents.map((student) => (
                <tr
                  key={student.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 font-mono text-gray-500">
                    {student.matricule}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-blue-100 text-[#0f3d6e] flex items-center justify-center font-bold text-xs">
                        {student.nom[0]}
                        {student.prenom[0]}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          {student.nom} {student.prenom}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-medium">
                      {student.classe}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">
                    {student.moyenne}/20
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${student.statut === 'Actif' ? 'bg-green-100 text-green-700' : student.statut === 'Inactif' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'}`}
                    >
                      {student.statut}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Link
                        to={`/dashboard/admin/student/${student.id}`}
                        className="p-1 text-gray-400 hover:text-[#0f3d6e]"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                      <button className="p-1 text-gray-400 hover:text-blue-600">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-red-600">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
          <span>Affichage 1-5 sur 524</span>
          <div className="flex gap-2">
            <button
              className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50"
              disabled
            >
              Précédent
            </button>
            <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50">
              Suivant
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}