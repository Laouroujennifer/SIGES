import { HelpCircle, Book, Video, FileText } from 'lucide-react'
import { DashboardLayout } from '../components/DashboardLayout'

export function TeacherSupportPage() {
  return (
    <DashboardLayout role="teacher">
      <div className="mb-8 text-left">
        <h1 className="text-2xl font-black text-[#0f3d6e]">Support et Aides</h1>
        <p className="text-gray-500 font-medium">Ressources pédagogiques Le Triangle Divin</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
        <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-14 w-14 bg-blue-50 rounded-2xl flex items-center justify-center text-[#0f3d6e]">
              <Book size={28} />
            </div>
            <h3 className="text-lg font-black text-[#0f3d6e]">Guides PDF</h3>
          </div>
          <ul className="space-y-4">
            {['Saisie des notes EducMaster', 'Utilisation de l\'Assistant IA', 'Rapport de fin de trimestre'].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm font-bold text-gray-600 hover:text-[#0084ff] cursor-pointer group">
                <FileText className="h-5 w-5 text-gray-300 group-hover:text-[#0084ff]" /> {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-14 w-14 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500">
              <Video size={28} />
            </div>
            <h3 className="text-lg font-black text-[#0f3d6e]">Tutoriels Vidéo</h3>
          </div>
          <ul className="space-y-4">
            {['Première connexion', 'Générer un bulletin', 'Envoyer un SMS vocal'].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm font-bold text-gray-600 hover:text-orange-500 cursor-pointer group">
                <Video className="h-5 w-5 text-gray-300 group-hover:text-orange-500" /> {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2 bg-linear-to-r from-[#0f3d6e] to-[#1e5a9e] rounded-[32px] p-10 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-4">
              <HelpCircle className="h-10 w-10 text-[#fbbf24]" />
              <h3 className="text-2xl font-black">Besoin d'une assistance technique ?</h3>
            </div>
            <p className="mb-8 text-blue-100 max-w-xl font-medium">
              Notre équipe technique IFRI est disponible pour vous aider à prendre en main la plateforme ou résoudre un bug.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-[#fbbf24] text-[#0f3d6e] px-8 py-3 rounded-2xl font-black hover:bg-orange-400 transition-all">
                Contacter le support
              </button>
              <button className="bg-white/10 border border-white/20 text-white px-8 py-3 rounded-2xl font-bold hover:bg-white/20 transition-all">
                Consulter la FAQ
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}