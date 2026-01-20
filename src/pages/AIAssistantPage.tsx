
import {
  BrainCircuit,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  BookOpen,
} from 'lucide-react'
import { DashboardLayout } from '../components/DashboardLayout'
export function AIAssistantPage() {
  return (
    <DashboardLayout role="admin">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
          <BrainCircuit className="h-8 w-8 text-[#0f3d6e]" />
          Assistant Pédagogique Intelligent
        </h1>
        <p className="text-gray-500 mt-2">
          Analyse automatique des performances et recommandations personnalisées
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">Élèves en difficulté</span>
            <AlertTriangle className="h-5 w-5 text-red-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900">8</p>
          <p className="text-xs text-red-600 mt-1">
            Nécessite attention immédiate
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">En progression</span>
            <TrendingDown className="h-5 w-5 text-green-500 rotate-180" />
          </div>
          <p className="text-3xl font-bold text-gray-900">15</p>
          <p className="text-xs text-green-600 mt-1">Amélioration notable</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">Exercices générés</span>
            <BookOpen className="h-5 w-5 text-blue-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900">42</p>
          <p className="text-xs text-gray-500 mt-1">Ce mois-ci</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">Taux de réussite</span>
            <CheckCircle className="h-5 w-5 text-green-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900">78%</p>
          <p className="text-xs text-green-600 mt-1">+5% vs mois dernier</p>
        </div>
      </div>

      {/* Alerts Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-6">
          Alertes Prioritaires
        </h2>
        <div className="space-y-4">
          {[
            {
              student: 'Jean KODJO',
              classe: 'CM2',
              issue: 'Baisse significative en Mathématiques',
              detail: 'Moyenne passée de 14/20 à 09/20 en 2 semaines',
              recommendation:
                'Exercices de révision sur les fractions et les décimaux',
              priority: 'high',
            },
            {
              student: 'Marie DOSSOU',
              classe: 'CE1',
              issue: 'Absences répétées non justifiées',
              detail: '5 absences sur les 10 derniers jours',
              recommendation: 'Contacter les parents pour suivi',
              priority: 'high',
            },
            {
              student: 'Paul ALAPINI',
              classe: 'CP',
              issue: 'Difficultés en lecture',
              detail: 'Vitesse de lecture inférieure à la moyenne de classe',
              recommendation: 'Séances de lecture individualisée recommandées',
              priority: 'medium',
            },
          ].map((alert, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-xl border-l-4 ${alert.priority === 'high' ? 'bg-red-50 border-red-500' : 'bg-orange-50 border-orange-500'}`}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">
                    {alert.student}
                  </h3>
                  <p className="text-sm text-gray-600">
                    Classe: {alert.classe}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${alert.priority === 'high' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'}`}
                >
                  {alert.priority === 'high' ? 'URGENT' : 'ATTENTION'}
                </span>
              </div>

              <div className="space-y-2">
                <div>
                  <p className="text-sm font-medium text-gray-700">
                    Problème détecté:
                  </p>
                  <p className="text-sm text-gray-900">{alert.issue}</p>
                  <p className="text-xs text-gray-500 mt-1">{alert.detail}</p>
                </div>

                <div className="pt-3 border-t border-gray-200">
                  <p className="text-sm font-medium text-gray-700 mb-1">
                    💡 Recommandation IA:
                  </p>
                  <p className="text-sm text-gray-900">
                    {alert.recommendation}
                  </p>
                </div>
              </div>

              <div className="flex gap-3 mt-4">
                <button className="flex-1 bg-[#0f3d6e] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#0a2a4d]">
                  Voir le dossier
                </button>
                <button className="flex-1 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50">
                  Générer exercices
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
