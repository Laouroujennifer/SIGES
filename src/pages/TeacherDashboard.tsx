// Correction : On retire 'Calendar' de la liste des imports
import { Users, CheckSquare, BrainCircuit } from 'lucide-react' 
import { DashboardLayout } from '../components/DashboardLayout'
import { StatCard } from '../components/StatCard'
import { PedagogicalAssistant } from '../components/PedagogicalAssistant'
import { AppreciationGenerator } from '../components/AppreciationGenerator'

export function TeacherDashboard() {
  return (
    <DashboardLayout role="teacher">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Espace Enseignant - Classe CM1/B
          </h1>
          <p className="text-gray-500 text-sm">
            Gestion de classe et suivi pédagogique
          </p>
        </div>
        <button className="bg-[#fbbf24] text-white px-4 py-2 rounded-lg font-medium hover:bg-orange-500 transition-colors shadow-sm">
          Faire l'appel
        </button>
      </div>

      {/* Class Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Élèves présents"
          value="24/26"
          icon={Users}
          iconColor="text-green-500 bg-green-500"
          trend="2 absents"
          trendColor="text-red-500"
        />
        <StatCard
          title="Moyenne de classe"
          value="13.8"
          icon={BrainCircuit}
          iconColor="text-blue-500 bg-blue-500"
          trend="+0.2"
          trendColor="text-green-500"
        />
        <StatCard
          title="Devoirs à corriger"
          value="12"
          icon={CheckSquare}
          iconColor="text-orange-500 bg-orange-500"
          trend="Urgent"
          trendColor="text-orange-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: API & Students */}
        <div className="lg:col-span-2 space-y-8">
          <PedagogicalAssistant />

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              Dernières notes saisies
            </h3>
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                  <th className="pb-3 font-medium">Élève</th>
                  <th className="pb-3 font-medium">Matière</th>
                  <th className="pb-3 font-medium">Note</th>
                  <th className="pb-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {[
                  {
                    name: 'Obryan DADJO',
                    subject: 'Mathématiques',
                    grade: '08/20',
                    date: "Aujourd'hui",
                  },
                  {
                    name: 'Michelle HENRY',
                    subject: 'Mathématiques',
                    grade: '16/20',
                    date: "Aujourd'hui",
                  },
                  {
                    name: 'Guy HOUNDJE',
                    subject: 'Mathématiques',
                    grade: '14/20',
                    date: "Aujourd'hui",
                  },
                ].map((row, i) => (
                  <tr key={i} className="text-sm">
                    <td className="py-3 font-medium text-gray-900">
                      {row.name}
                    </td>
                    <td className="py-3 text-gray-600">{row.subject}</td>
                    <td
                      className={`py-3 font-bold ${parseInt(row.grade) < 10 ? 'text-red-500' : 'text-green-600'}`}
                    >
                      {row.grade}
                    </td>
                    <td className="py-3 text-gray-500">{row.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Tools */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              Outils Rapides
            </h3>
            <div className="space-y-4">
              <AppreciationGenerator
                studentName="Obryan DADJO"
                average={8.5}
                strengths={['Sport', 'Dessin']}
                weaknesses={['Mathématiques', 'Concentration']}
              />
            </div>
          </div>

          <div className="bg-[#0f3d6e] rounded-xl p-6 text-white">
            <h3 className="font-bold mb-2">Prochain Cours</h3>
            <div className="text-3xl font-bold mb-1">10:00</div>
            <div className="text-blue-200 mb-4">Mathématiques • Salle 12</div>
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-white/20 border-2 border-[#0f3d6e] flex items-center justify-center text-xs"
                >
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
              <div className="w-8 h-8 rounded-full bg-[#fbbf24] border-2 border-[#0f3d6e] flex items-center justify-center text-xs text-[#0f3d6e] font-bold">
                +22
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}