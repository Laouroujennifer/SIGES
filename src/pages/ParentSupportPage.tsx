import { HelpCircle, Phone, Mail, MessageCircle } from 'lucide-react'
import { DashboardLayout } from '../components/DashboardLayout'
export function ParentSupportPage() {
  return (
    <DashboardLayout role="parent">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Support et Aides</h1>
        <p className="text-gray-500">Nous sommes là pour vous aider</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
              <Phone className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Par Téléphone</h3>
              <p className="text-sm text-gray-500">Lun-Ven: 8h-17h</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-[#0f3d6e] mb-2">
            +229 97 00 00 00
          </p>
          <button className="w-full bg-blue-50 text-blue-700 py-2 rounded-lg text-sm font-medium hover:bg-blue-100">
            Appeler maintenant
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600">
              <Mail className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Par Email</h3>
              <p className="text-sm text-gray-500">Réponse sous 24h</p>
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-2">contact@triangledivin.bj</p>
          <button className="w-full bg-green-50 text-green-700 py-2 rounded-lg text-sm font-medium hover:bg-green-100">
            Envoyer un email
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          Questions Fréquentes
        </h3>
        <div className="space-y-4">
          {[
            {
              q: 'Comment consulter les notes de mon enfant ?',
              a: "Rendez-vous dans la section 'Bulletin de notes' du menu.",
            },
            {
              q: 'Comment effectuer un paiement ?',
              a: "Allez dans 'Paiements' et suivez les instructions pour Mobile Money.",
            },
            {
              q: 'Comment justifier une absence ?',
              a: "Contactez l'enseignant par email ou SMS avec le motif.",
            },
            {
              q: 'Comment télécharger la carte scolaire ?',
              a: "Section 'Carte scolaire', cliquez sur 'Télécharger'.",
            },
          ].map((faq, idx) => (
            <details key={idx} className="group">
              <summary className="flex items-center justify-between cursor-pointer p-4 bg-gray-50 rounded-lg hover:bg-gray-100">
                <span className="font-medium text-gray-900">{faq.q}</span>
                <HelpCircle className="h-5 w-5 text-gray-400 group-open:text-[#0f3d6e]" />
              </summary>
              <p className="mt-2 px-4 text-sm text-gray-600">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-[#0f3d6e] to-[#1e5a9e] rounded-xl p-8 text-white text-center">
        <MessageCircle className="h-12 w-12 mx-auto mb-4" />
        <h3 className="text-2xl font-bold mb-2">Besoin d'aide immédiate ?</h3>
        <p className="mb-6">
          Notre équipe est disponible pour répondre à toutes vos questions
        </p>
        <button className="bg-white text-[#0f3d6e] px-8 py-3 rounded-lg font-bold hover:bg-blue-50">
          Démarrer une conversation
        </button>
      </div>
    </DashboardLayout>
  )
}
