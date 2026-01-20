
import { Users, User, BookOpen, Presentation } from 'lucide-react'
import { DashboardLayout } from '../components/DashboardLayout'
import { StatCard } from '../components/StatCard'
import { StudentTable } from '../components/StudentTable'
import { TeacherList } from '../components/TeacherList'
export function DashboardPage() {
  return (
    <DashboardLayout>
      {/* Breadcrumb Area */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-700">Tableau de bord</h1>
        <div className="bg-gray-200 px-4 py-2 rounded-lg text-sm text-gray-600 font-medium flex items-center gap-2">
          <span className="text-gray-500">🏠 Accueil</span>
          <span className="text-gray-400">›</span>
          <span className="text-[#0f3d6e]">Tableau de bord</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total des Élèves"
          value="300"
          icon={Users}
          iconColor="text-orange-500 bg-orange-500"
          trend="10.32%"
          trendColor="text-orange-500"
        />
        <StatCard
          title="Total Enseignants"
          value="110"
          icon={User}
          iconColor="text-blue-500 bg-blue-500"
          trend="10.32%"
          trendColor="text-blue-500"
        />
        <StatCard
          title="Total des Cours"
          value="19"
          icon={BookOpen}
          iconColor="text-purple-500 bg-purple-500"
          trend="10.32%"
          trendColor="text-purple-500"
        />
        <StatCard
          title="Total des Classes"
          value="20"
          icon={Presentation}
          iconColor="text-red-500 bg-red-500"
          trend="10.32%"
          trendColor="text-red-500"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <StudentTable />
        </div>
        <div className="lg:col-span-1">
          <TeacherList />
        </div>
      </div>
    </DashboardLayout>
  )
}
