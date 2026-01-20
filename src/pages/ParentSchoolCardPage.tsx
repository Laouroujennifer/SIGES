import { DashboardLayout } from '../components/DashboardLayout'
import { Download, Printer, QrCode } from 'lucide-react'

export function ParentSchoolCardPage() {
  const student = {
    name: 'AVAVI',
    firstName: 'Gildéric Donald',
    matricule: '1453689',
    birthDate: '12/09/2003 à Savè',
    class: 'CM1',
    photo: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    expiry: '23/02/2025'
  }

  return (
    <DashboardLayout role="parent">
      <div className="max-w-4xl mx-auto py-10 text-left">
        
        {/* LE CONTENEUR DE LA CARTE (Style Image) */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 relative overflow-hidden mb-10">
          
          {/* Titre Principal */}
          <h1 className="text-center text-xl font-black text-gray-800 mb-10 tracking-widest uppercase">
            Carte d'identité scolaire
          </h1>

          <div className="grid grid-cols-12 gap-8 items-start">
            
            {/* Colonne Gauche : Infos */}
            <div className="col-span-7 space-y-6">
              <h2 className="text-sm font-black text-gray-800 mb-4">Information Générale</h2>
              
              <div className="space-y-4">
                <InfoLine label="Nom" value={student.name} />
                <InfoLine label="Prénom" value={student.firstName} />
                <InfoLine label="Né (e) le" value={student.birthDate} />
                <InfoLine label="Matricule" value={student.matricule} />
                <InfoLine label="Classe" value={student.class} />
              </div>

              {/* QR Code en bas à gauche */}
              <div className="pt-6">
                <div className="bg-white p-1 border border-gray-200 inline-block rounded-lg shadow-sm">
                  <QrCode size={80} className="text-gray-800" />
                </div>
              </div>
            </div>

            {/* Colonne Droite : Photo & Signature */}
            <div className="col-span-5 flex flex-col items-end">
              <div className="w-56 h-64 rounded-2xl overflow-hidden border-4 border-white shadow-xl mb-6">
                <img 
                  src={student.photo} 
                  alt="Student" 
                  className="w-full h-full object-cover" 
                />
              </div>

              {/* Signature Stylisée */}
              <div className="mr-4">
                <svg width="120" height="40" viewBox="0 0 120 40" className="text-[#0f3d6e] opacity-80">
                    <path d="M10 30 Q 30 10 50 30 T 90 20 T 110 30" fill="none" stroke="currentColor" strokeWidth="2" />
                    <path d="M40 10 L 80 35" fill="none" stroke="currentColor" strokeWidth="1" />
                </svg>
              </div>
            </div>
          </div>

          {/* Footer de la carte : Date Expire & Barre de couleur */}
          <div className="mt-8">
            <p className="text-center text-[10px] font-black text-gray-800 mb-2 uppercase tracking-tighter">
              Expire le {student.expiry}
            </p>
            {/* Barre Tricolore (Vert, Orange, Rouge) */}
            <div className="flex h-1.5 w-full max-w-md mx-auto rounded-full overflow-hidden">
                <div className="w-1/3 bg-emerald-500"></div>
                <div className="w-1/3 bg-amber-500"></div>
                <div className="w-1/3 bg-red-500"></div>
            </div>
          </div>
        </div>

        {/* BOUTONS D'ACTION (Fidèles à l'image) */}
        <div className="flex justify-center gap-6">
          <button className="bg-[#0084ff] text-white px-10 py-4 rounded-xl font-bold flex items-center gap-3 shadow-lg shadow-blue-100 hover:bg-blue-600 transition-all">
            <Download size={20} /> Télécharger
          </button>
          <button className="bg-[#0084ff] text-white px-10 py-4 rounded-xl font-bold flex items-center gap-3 shadow-lg shadow-blue-100 hover:bg-blue-600 transition-all">
            <Printer size={20} /> Imprimer
          </button>
        </div>

      </div>
    </DashboardLayout>
  )
}

// Petit composant interne pour les lignes d'info
function InfoLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline gap-4">
      <p className="text-sm font-medium text-gray-500 w-24">{label} :</p>
      <p className="text-base font-black text-[#0f3d6e] uppercase tracking-tight">{value}</p>
    </div>
  )
}