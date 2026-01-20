import { DashboardLayout } from '../components/DashboardLayout'
import { StatCard } from '../components/StatCard'
import { CreditCard, AlertCircle, Download, CheckCircle, Search } from 'lucide-react'

export function AdminFinancial() {
  const transactions = [
    { id: 1, student: 'Obryan DADJO', amount: '25.000', method: 'MoMo', status: 'Payé', date: '05/01/2026' },
    { id: 2, student: 'Brooklyn SINZO', amount: '15.000', method: 'Espèces', status: 'Payé', date: '04/01/2026' },
    { id: 3, student: 'Kathryn MORA', amount: '25.000', method: 'Moov', status: 'En attente', date: '03/01/2026' },
  ]

  return (
    <DashboardLayout role="admin">
      <div className="mb-8 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Gestion Financière</h1>
        <button className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2">
          <Download size={18} /> Exporter Rapport
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard title="Total Attendu" value="5.000.000" icon={CreditCard} iconColor="bg-blue-500" trend="Scolarité annuelle" />
        <StatCard title="Total Encaissé" value="2.500.000" icon={CheckCircle} iconColor="bg-green-500" trend="50% du total" />
        <StatCard title="Restant à percevoir" value="2.500.000" icon={AlertCircle} iconColor="bg-red-500" trend="120 élèves relancés" />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h3 className="font-bold text-gray-800">Transactions Récentes</h3>
          <div className="relative">
             <input type="text" placeholder="Rechercher un reçu..." className="pl-10 pr-4 py-2 border rounded-lg text-sm outline-none w-64" />
             <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
          </div>
        </div>
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-600 text-sm">
            <tr>
              <th className="px-6 py-4">Élève</th>
              <th className="px-6 py-4">Montant (FCFA)</th>
              <th className="px-6 py-4">Mode</th>
              <th className="px-6 py-4">Statut</th>
              <th className="px-6 py-4">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {transactions.map(t => (
              <tr key={t.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium">{t.student}</td>
                <td className="px-6 py-4">{t.amount}</td>
                <td className="px-6 py-4">{t.method}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${t.status === 'Payé' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                    {t.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-500">{t.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  )
}