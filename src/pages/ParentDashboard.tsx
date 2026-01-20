
import { CreditCard, Bell } from 'lucide-react'
import { DashboardLayout } from '../components/DashboardLayout'

export function ParentDashboard() {
  return (
    <DashboardLayout role="parent">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Espace Parents</h1>
          <p className="text-gray-500 text-sm">Suivi de Obryan DADJO (CI/C)</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600">
            Année scolaire 2024-2025
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Info Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Child Profile Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-start gap-6">
            <div className="w-24 h-24 rounded-full bg-gray-200 overflow-hidden border-4 border-white shadow-md">
              <img
                src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                alt="Child"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Obryan DADJO
                  </h2>
                  <p className="text-gray-500">Classe de CI/C • M. Onel F.</p>
                </div>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                  Inscrit
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="bg-gray-50 p-3 rounded-lg text-center">
                  <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                    Moyenne
                  </div>
                  <div className="text-xl font-bold text-[#0f3d6e]">
                    14.5/20
                  </div>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg text-center">
                  <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                    Absences
                  </div>
                  <div className="text-xl font-bold text-orange-500">4</div>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg text-center">
                  <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                    Rang
                  </div>
                  <div className="text-xl font-bold text-gray-700">5ème</div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Grades */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-bold text-gray-800">Dernières notes</h3>
              <button className="text-sm text-blue-600 hover:underline">
                Voir tout
              </button>
            </div>
            <div className="divide-y divide-gray-50">
              {[
                {
                  subject: 'Mathématiques',
                  grade: '08/20',
                  type: 'Devoir surveillé',
                  date: '12 Oct',
                },
                {
                  subject: 'Français',
                  grade: '15/20',
                  type: 'Interrogation',
                  date: '10 Oct',
                },
                {
                  subject: 'Dessin',
                  grade: '18/20',
                  type: 'Pratique',
                  date: '08 Oct',
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="p-4 flex items-center justify-between hover:bg-gray-50"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold ${parseInt(item.grade) < 10 ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}
                    >
                      {item.grade.split('/')[0]}
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">
                        {item.subject}
                      </h4>
                      <p className="text-xs text-gray-500">{item.type}</p>
                    </div>
                  </div>
                  <span className="text-sm text-gray-400">{item.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-6">
          {/* Payments */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-gray-400" />
              Scolarité
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg border border-green-100">
                <div>
                  <div className="text-xs text-green-700 font-medium">
                    1er Trimestre
                  </div>
                  <div className="text-sm font-bold text-green-800">Payé</div>
                </div>
                <div className="text-green-600 font-bold">25.000 FCFA</div>
              </div>
              <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg border border-orange-100">
                <div>
                  <div className="text-xs text-orange-700 font-medium">
                    2ème Trimestre
                  </div>
                  <div className="text-sm font-bold text-orange-800">
                    En attente
                  </div>
                </div>
                <div className="text-orange-600 font-bold">25.000 FCFA</div>
              </div>
              <button className="w-full py-2 bg-[#0f3d6e] text-white rounded-lg font-medium text-sm hover:bg-[#1e5a9e] transition-colors">
                Payer maintenant
              </button>
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Bell className="h-5 w-5 text-gray-400" />
              Messages École
            </h3>
            <div className="space-y-4">
              <div className="text-sm">
                <p className="font-medium text-gray-900">Réunion des parents</p>
                <p className="text-gray-500 text-xs mt-1">
                  Vendredi 15 Octobre à 18h00. Présence obligatoire.
                </p>
              </div>
              <div className="h-px bg-gray-100"></div>
              <div className="text-sm">
                <p className="font-medium text-gray-900">Sortie scolaire Zoo</p>
                <p className="text-gray-500 text-xs mt-1">
                  Autorisation à signer avant le 20 Octobre.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
