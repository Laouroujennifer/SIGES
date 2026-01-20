
import { Send, Users } from 'lucide-react'
import { DashboardLayout } from '../components/DashboardLayout'
export function TeacherMailPage() {
  return (
    <DashboardLayout role="teacher">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Envoyer un Email</h1>
        <p className="text-gray-500">Communication avec les parents d'élèves</p>
      </div>

      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Destinataires
            </label>
            <div className="flex gap-2 mb-3">
              <button
                type="button"
                className="bg-[#0f3d6e] text-white px-3 py-1 rounded-full text-sm"
              >
                Toute la classe
              </button>
              <button
                type="button"
                className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm hover:bg-gray-200"
              >
                Sélection
              </button>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 flex items-center gap-2 text-sm text-gray-600">
              <Users className="h-4 w-4" /> 32 parents sélectionnés
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Objet
            </label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#0f3d6e] outline-none"
              placeholder="Ex: Réunion parents-professeurs"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Message
            </label>
            <textarea
              rows={8}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#0f3d6e] outline-none"
              placeholder="Rédigez votre message..."
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#0f3d6e] text-white py-3 rounded-lg font-bold hover:bg-[#0a2a4d] flex items-center justify-center gap-2"
          >
            <Send className="h-5 w-5" /> Envoyer l'email
          </button>
        </form>
      </div>
    </DashboardLayout>
  )
}
