import { MessageSquare } from 'lucide-react'
import { DashboardLayout } from '../components/DashboardLayout'
export function ParentSMSPage() {
  return (
    <DashboardLayout role="parent">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Envoyer un SMS</h1>
        <p className="text-gray-500">Message rapide à l'enseignant</p>
      </div>

      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Destinataire
            </label>
            <select className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#0f3d6e] outline-none">
              <option>M. Kossi (Enseignant) - +229 97 00 00 01</option>
              <option>Direction - +229 97 00 00 00</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Message SMS
            </label>
            <textarea
              rows={4}
              maxLength={160}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#0f3d6e] outline-none"
              placeholder="Rédigez votre SMS (max 160 caractères)..."
            />
            <p className="text-xs text-gray-500 mt-1">0/160 caractères</p>
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
            <p className="text-sm text-blue-900">
              <strong>💡 Conseil:</strong> Pour les messages longs, privilégiez
              l'email.
            </p>
          </div>

          <button
            type="submit"
            className="w-full bg-[#0f3d6e] text-white py-3 rounded-lg font-bold hover:bg-[#0a2a4d] flex items-center justify-center gap-2"
          >
            <MessageSquare className="h-5 w-5" /> Envoyer le SMS
          </button>
        </form>
      </div>
    </DashboardLayout>
  )
}
