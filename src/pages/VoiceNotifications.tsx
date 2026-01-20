import { useState } from 'react'
import { DashboardLayout } from '../components/DashboardLayout'
import { Mic, Volume2, Send, Clock, CheckCircle, XCircle } from 'lucide-react'
export function VoiceNotifications() {
  const [message, setMessage] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const voiceHistory = [
    {
      id: 1,
      message: 'Rappel: Réunion des parents vendredi 18h',
      recipients: 45,
      status: 'delivered',
      date: '2024-10-12',
    },
    {
      id: 2,
      message: "Votre enfant a été absent aujourd'hui",
      recipients: 3,
      status: 'delivered',
      date: '2024-10-11',
    },
    {
      id: 3,
      message: 'Paiement du 2ème trimestre attendu',
      recipients: 12,
      status: 'pending',
      date: '2024-10-10',
    },
  ]
  return (
    <DashboardLayout role="admin">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Messages Vocaux
          </h1>
          <p className="text-gray-500">
            Communication vocale pour parents analphabètes
          </p>
        </div>

        {/* Create Voice Message */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Volume2 className="h-5 w-5 text-[#fbbf24]" />
            Créer un message vocal
          </h2>

          <div className="space-y-4">
            {/* Message Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Message (sera converti en vocal)
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full h-32 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                placeholder="Exemple: Bonjour, votre enfant a été absent aujourd'hui. Veuillez nous contacter..."
              />
              <p className="text-xs text-gray-500 mt-1">
                Le message sera lu en français par une voix automatique
              </p>
            </div>

            {/* Recording Option */}
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
              <button
                onClick={() => setIsRecording(!isRecording)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${isRecording ? 'bg-red-500 text-white' : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'}`}
              >
                <Mic className="h-4 w-4" />
                {isRecording
                  ? "Arrêter l'enregistrement"
                  : 'Enregistrer ma voix'}
              </button>
              {isRecording && (
                <div className="flex items-center gap-2 text-red-500">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">
                    Enregistrement en cours...
                  </span>
                </div>
              )}
            </div>

            {/* Recipients */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Destinataires
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="flex items-center gap-2 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 text-blue-600"
                  />
                  <span className="text-sm">Tous les parents</span>
                </label>
                <label className="flex items-center gap-2 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 text-blue-600"
                  />
                  <span className="text-sm">Parents CI/C</span>
                </label>
                <label className="flex items-center gap-2 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 text-blue-600"
                  />
                  <span className="text-sm">Parents CE2</span>
                </label>
                <label className="flex items-center gap-2 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 text-blue-600"
                  />
                  <span className="text-sm">Parents CM1/B</span>
                </label>
              </div>
            </div>

            {/* Send Button */}
            <button className="w-full bg-[#0f3d6e] text-white py-3 rounded-lg font-bold hover:bg-[#1e5a9e] transition-colors flex items-center justify-center gap-2">
              <Send className="h-5 w-5" />
              Envoyer le message vocal
            </button>
          </div>
        </div>

        {/* History */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-800">
              Historique des messages
            </h2>
          </div>
          <div className="divide-y divide-gray-100">
            {voiceHistory.map((item) => (
              <div
                key={item.id}
                className="p-6 hover:bg-gray-50 transition-colors"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 mb-1">
                      {item.message}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Volume2 className="h-4 w-4" />
                        {item.recipients} destinataires
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {item.date}
                      </span>
                    </div>
                  </div>
                  <div
                    className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${item.status === 'delivered' ? 'bg-green-100 text-green-700' : item.status === 'pending' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'}`}
                  >
                    {item.status === 'delivered' ? (
                      <>
                        <CheckCircle className="h-3 w-3" /> Envoyé
                      </>
                    ) : item.status === 'pending' ? (
                      <>
                        <Clock className="h-3 w-3" /> En cours
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3 w-3" /> Échec
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
