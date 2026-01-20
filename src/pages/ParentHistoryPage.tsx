import { CheckCircle, Clock, XCircle, Download } from 'lucide-react'
import { DashboardLayout } from '../components/DashboardLayout'
export function ParentHistoryPage() {
  return (
    <DashboardLayout role="parent">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Historique des Transactions
          </h1>
          <p className="text-gray-500">Tous les paiements effectués</p>
        </div>
        <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-50">
          <Download className="h-4 w-4" /> Exporter
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500 mb-2">Total Payé</p>
          <p className="text-3xl font-bold text-gray-900">125.000 FCFA</p>
          <p className="text-xs text-green-600 mt-1">Année 2023-2024</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500 mb-2">En Attente</p>
          <p className="text-3xl font-bold text-gray-900">50.000 FCFA</p>
          <p className="text-xs text-orange-600 mt-1">Scolarité T2</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500 mb-2">Transactions</p>
          <p className="text-3xl font-bold text-gray-900">8</p>
          <p className="text-xs text-gray-500 mt-1">Cette année</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-100">
            <tr>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Motif</th>
              <th className="px-6 py-4">Mode de Paiement</th>
              <th className="px-6 py-4">Montant</th>
              <th className="px-6 py-4">Statut</th>
              <th className="px-6 py-4">Reçu</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {[
              {
                date: '15 Oct 2023',
                motif: 'Scolarité T1',
                mode: 'MTN Mobile Money',
                amount: '50.000',
                status: 'success',
              },
              {
                date: '01 Sept 2023',
                motif: 'Frais Inscription',
                mode: 'Moov Money',
                amount: '10.000',
                status: 'success',
              },
              {
                date: '01 Sept 2023',
                motif: 'Tenue Scolaire',
                mode: 'Espèces',
                amount: '15.000',
                status: 'success',
              },
              {
                date: '05 Sept 2023',
                motif: 'Cantine (Sept)',
                mode: 'MTN Mobile Money',
                amount: '20.000',
                status: 'success',
              },
              {
                date: '05 Oct 2023',
                motif: 'Cantine (Oct)',
                mode: 'MTN Mobile Money',
                amount: '20.000',
                status: 'success',
              },
              {
                date: '10 Oct 2023',
                motif: 'Sortie Scolaire',
                mode: 'Moov Money',
                amount: '5.000',
                status: 'success',
              },
              {
                date: '20 Oct 2023',
                motif: 'Fournitures',
                mode: 'Espèces',
                amount: '5.000',
                status: 'success',
              },
              {
                date: '25 Nov 2023',
                motif: 'Cantine (Nov)',
                mode: 'En attente',
                amount: '20.000',
                status: 'pending',
              },
            ].map((tx, idx) => (
              <tr key={idx} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-gray-500">{tx.date}</td>
                <td className="px-6 py-4 font-medium text-gray-900">
                  {tx.motif}
                </td>
                <td className="px-6 py-4">
                  <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs font-medium">
                    {tx.mode}
                  </span>
                </td>
                <td className="px-6 py-4 font-mono font-bold text-gray-900">
                  {tx.amount} FCFA
                </td>
                <td className="px-6 py-4">
                  {tx.status === 'success' ? (
                    <span className="flex items-center gap-1 text-green-600">
                      <CheckCircle className="h-4 w-4" /> Payé
                    </span>
                  ) : tx.status === 'pending' ? (
                    <span className="flex items-center gap-1 text-orange-600">
                      <Clock className="h-4 w-4" /> En attente
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-red-600">
                      <XCircle className="h-4 w-4" /> Échoué
                    </span>
                  )}
                </td>
                <td className="px-6 py-4">
                  {tx.status === 'success' && (
                    <button className="text-[#0f3d6e] text-sm font-medium hover:underline">
                      Télécharger
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  )
}
