import {
  Users,
  BookOpen,
  Presentation,
  TrendingUp,
  AlertCircle,
  CreditCard,
  Mic,
} from 'lucide-react'
import { DashboardLayout } from '../components/DashboardLayout'
import { StatCard } from '../components/StatCard'

import { PedagogicalAssistant } from '../components/PedagogicalAssistant'
import { Link } from 'react-router-dom'
export function AdminDashboard() {
  return (
    <DashboardLayout role="admin">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Tableau de bord Administration
          </h1>
          <p className="text-gray-500 text-sm">
            Vue d'ensemble et gestion globale
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            to="/dashboard/admin/enrollment"
            className="bg-[#0f3d6e] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#1e5a9e] transition-colors flex items-center gap-2"
          >
            <Users className="h-4 w-4" /> Nouvelle Inscription
          </Link>
          <Link
            to="/dashboard/admin/voice"
            className="bg-[#fbbf24] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-orange-500 transition-colors flex items-center gap-2"
          >
            <Mic className="h-4 w-4" /> Message Vocal
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total des Élèves"
          value="300"
          icon={Users}
          iconColor="text-orange-500 bg-orange-500"
          trend="+12 inscriptions"
          trendColor="text-green-500"
        />
        <StatCard
          title="Paiements Reçus"
          value="2.5M"
          icon={CreditCard}
          iconColor="text-green-500 bg-green-500"
          trend="85% recouvré"
          trendColor="text-green-500"
        />
        <StatCard
          title="Alertes Pédagogiques"
          value="12"
          icon={AlertCircle}
          iconColor="text-red-500 bg-red-500"
          trend="+3 cette semaine"
          trendColor="text-red-500"
        />
        <StatCard
          title="Taux de Présence"
          value="94%"
          icon={TrendingUp}
          iconColor="text-blue-500 bg-blue-500"
          trend="Stable"
          trendColor="text-gray-500"
        />
      </div>

      {/* Pedagogical Assistant Section */}
      <div className="mb-8">
        <PedagogicalAssistant />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-gray-800">
              Dernières Inscriptions
            </h3>
            <Link
              to="/dashboard/admin/students"
              className="text-sm text-blue-600 hover:underline"
            >
              Voir tout
            </Link>
          </div>
          
        </div>
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              Actions Rapides
            </h3>
            <div className="space-y-3">
              <Link
                to="/dashboard/admin/financial"
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                    <CreditCard className="h-4 w-4" />
                  </div>
                  <span className="font-medium text-gray-700">
                    Gestion Financière
                  </span>
                </div>
                <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full">
                  3 retards
                </span>
              </Link>
              <Link
                to="/dashboard/admin/schedule"
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <span className="font-medium text-gray-700">
                    Emplois du temps
                  </span>
                </div>
              </Link>
              <Link
                to="/dashboard/admin/classes"
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
                    <Presentation className="h-4 w-4" />
                  </div>
                  <span className="font-medium text-gray-700">
                    Gestion des Classes
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
