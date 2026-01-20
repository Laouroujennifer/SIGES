import { useParams } from 'react-router-dom'
import { DashboardLayout } from '../components/DashboardLayout'
import { StudentIDCard } from '../components/StudentIDCard'
import { TrendingUp, Calendar, AlertCircle } from 'lucide-react'

// Mock de base de données d'élèves
const studentsData = [
  {
    id: '2024001',
    name: 'Obryan DADJO',
    class: 'CI/C',
    photo:
      'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    year: '2024-2025',
    dateOfBirth: '12/09/2020',
    parentName: 'M. DADJO Jean',
    parentPhone: '+229 97554433',
    parentEmail: 'jean.dadjo@email.com',
    address: 'Cococodji, Lot 45',
    grades: [
      { subject: 'Mathématiques', trimester1: 8, trimester2: 12, trimester3: 14 },
      { subject: 'Français', trimester1: 15, trimester2: 14, trimester3: 16 },
      { subject: 'Sciences', trimester1: 12, trimester2: 13, trimester3: 15 },
    ],
  },
  {
    id: '2024002',
    name: 'Alice KPEVI',
    class: 'CI/B',
    photo:
      'https://images.unsplash.com/photo-1502767089025-6572583495b5?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    year: '2024-2025',
    dateOfBirth: '20/08/2020',
    parentName: 'Mme KPEVI Anna',
    parentPhone: '+229 97123456',
    parentEmail: 'anna.kpevi@email.com',
    address: 'Cotonou, Rue 12',
    grades: [
      { subject: 'Mathématiques', trimester1: 12, trimester2: 14, trimester3: 16 },
      { subject: 'Français', trimester1: 14, trimester2: 15, trimester3: 17 },
      { subject: 'Sciences', trimester1: 13, trimester2: 14, trimester3: 15 },
    ],
  },
]

export function StudentProfile() {
  const { id } = useParams<{ id: string }>() // ID de l'URL

  // On cherche l'élève correspondant à l'ID
  const student = studentsData.find((s) => s.id === id)

  if (!student) {
    return (
      <DashboardLayout role="admin">
        <div className="max-w-4xl mx-auto py-20 text-center">
          <p className="text-xl font-bold text-red-500">Élève non trouvé !</p>
        </div>
      </DashboardLayout>
    )
  }

  const { grades } = student

  // Calcul de la moyenne générale
  const totalGrades = grades.reduce(
    (sum, g) => sum + g.trimester1 + g.trimester2 + g.trimester3,
    0
  )
  const moyenne = (totalGrades / (grades.length * 3)).toFixed(1)

  return (
    <DashboardLayout role="admin">
      <div className="max-w-6xl mx-auto py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Profil de l'élève</h1>
          <p className="text-gray-500">Dossier scolaire complet</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div>
            <StudentIDCard student={student} />

            <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-gray-800 mb-4">Informations personnelles</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-gray-500">Date de naissance</p>
                  <p className="font-medium text-gray-900">{student.dateOfBirth}</p>
                </div>
                <div>
                  <p className="text-gray-500">Adresse</p>
                  <p className="font-medium text-gray-900">{student.address}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-gray-800 mb-4">Contact parent/tuteur</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-gray-500">Nom</p>
                  <p className="font-medium text-gray-900">{student.parentName}</p>
                </div>
                <div>
                  <p className="text-gray-500">Téléphone</p>
                  <p className="font-medium text-gray-900">{student.parentPhone}</p>
                </div>
                <div>
                  <p className="text-gray-500">Email</p>
                  <p className="font-medium text-gray-900">{student.parentEmail}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-5 w-5 text-green-500" />
                  <span className="text-sm text-gray-500">Moyenne générale</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">{moyenne}/20</p>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="h-5 w-5 text-orange-500" />
                  <span className="text-sm text-gray-500">Absences</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">4</p>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <AlertCircle className="h-5 w-5 text-blue-500" />
                  <span className="text-sm text-gray-500">Rang</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">5ème</p>
              </div>
            </div>

            {/* Grades Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h3 className="font-bold text-gray-800">Évolution des notes</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                        Matière
                      </th>
                      <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700">
                        1er Trimestre
                      </th>
                      <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700">
                        2ème Trimestre
                      </th>
                      <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700">
                        3ème Trimestre
                      </th>
                      <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700">
                        Évolution
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {grades.map((grade, i) => {
                      const evolution = grade.trimester3 - grade.trimester1
                      return (
                        <tr key={i} className="hover:bg-gray-50">
                          <td className="px-6 py-4 font-medium text-gray-900">{grade.subject}</td>
                          <td className="px-6 py-4 text-center">
                            <span
                              className={`font-bold ${
                                grade.trimester1 < 10 ? 'text-red-500' : 'text-gray-900'
                              }`}
                            >
                              {grade.trimester1}/20
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <span
                              className={`font-bold ${
                                grade.trimester2 < 10 ? 'text-red-500' : 'text-gray-900'
                              }`}
                            >
                              {grade.trimester2}/20
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <span
                              className={`font-bold ${
                                grade.trimester3 < 10 ? 'text-red-500' : 'text-gray-900'
                              }`}
                            >
                              {grade.trimester3}/20
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${
                                evolution > 0
                                  ? 'bg-green-100 text-green-700'
                                  : evolution < 0
                                  ? 'bg-red-100 text-red-700'
                                  : 'bg-gray-100 text-gray-700'
                              }`}
                            >
                              {evolution > 0 ? '+' : ''}
                              {evolution}
                            </span>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
