
import { DashboardLayout } from '../components/DashboardLayout'
import { StudentIDCard } from '../components/StudentIDCard'
import { Printer, Download, Share2, Info, CheckCircle2 } from 'lucide-react' 

export function StudentCardView() {
  const student = {
    id: 'TD-2024-089',
    name: 'Obryan DADJO',
    class: 'CI / C',
    photo: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    year: '2024-2025'
  }

  return (
    <DashboardLayout role="admin">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Carte d'Identité Scolaire</h1>
            <p className="text-gray-500 text-sm">Document officiel de l'élève pour l'année en cours</p>
          </div>
          <div className="flex gap-3">
            <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600">
              <Printer className="h-5 w-5" />
            </button>
            <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600">
              <Share2 className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Aperçu de la carte */}
          <div className="flex flex-col items-center justify-center bg-gray-50 rounded-3xl p-12 border-2 border-dashed border-gray-200">
             <StudentIDCard student={student} />
             <p className="mt-8 text-xs text-gray-400 italic">Aperçu conforme au format PVC standard (86mm x 54mm)</p>
          </div>

          {/* Instructions et Actions */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h3 className="text-lg font-bold text-[#0f3d6e] mb-4">Informations sur la carte</h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <p className="text-sm text-gray-600 font-medium">Valide pour les examens nationaux et les sorties scolaires.</p>
                </li>
                <li className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <p className="text-sm text-gray-600 font-medium">Contient un QR Code sécurisé pour la vérification rapide par la direction.</p>
                </li>
              </ul>

              <div className="mt-8 pt-8 border-t border-gray-100">
                 <button className="w-full bg-[#0f3d6e] text-white py-4 rounded-xl font-bold hover:bg-[#1e5a9e] transition-all flex items-center justify-center gap-3 shadow-lg mb-4">
                   <Download className="h-5 w-5" /> Télécharger en PDF Haute Qualité
                 </button>
                 <button className="w-full bg-white border-2 border-[#fbbf24] text-[#fbbf24] py-4 rounded-xl font-bold hover:bg-[#fbbf24]/5 transition-all flex items-center justify-center gap-3">
                   Commander une carte PVC rigide
                 </button>
              </div>
            </div>

            <div className="bg-amber-50 rounded-2xl p-6 border border-amber-100 flex gap-4">
              <Info className="h-6 w-6 text-amber-600 shrink-0" />
              <div>
                <h4 className="font-bold text-amber-800 text-sm">Note importante</h4>
                <p className="text-amber-700 text-xs mt-1 leading-relaxed">
                  En cas de perte de la carte physique, vous pouvez présenter cette version numérique ou en imprimer une nouvelle. Toute falsification est passible de sanctions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}