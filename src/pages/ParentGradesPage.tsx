import { DashboardLayout } from '../components/DashboardLayout'
import { ChevronDown, Printer, User, CreditCard } from 'lucide-react'

export function ParentGradesPage() {
  const student = {
    name: 'AVAVI',
    firstName: 'Gildéric Donald',
    matricule: '1453689',
    birthDate: '12/09/2003 à Savè',
    class: 'CM1',
    photo: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
    teacher: 'Oriel ENAN'
  }

  const subjects = [
    "Français communication orale", "Français Expression écrite", "Français Lecture",
    "Français Orthographe", "Mathématique", "Education sociale (écrit)",
    "Education sociale (Oral)", "Education sociale (Anglais)",
    "Education Scientifique et Technologique (écrit)",
    "Education Scientifique et Technologique (oral)",
    "EA Poésie / Chant", "EA Conte / Couture", "EA Dessin", "EPS"
  ];

  return (
    <DashboardLayout role="parent">
      <div className="max-w-[1400px] mx-auto space-y-6 text-left pb-10">
        
        {/* --- SECTION HAUTE : INFOS & ACTIONS --- */}
        <div className="grid grid-cols-12 gap-6 items-start">
          
          {/* Bloc Infos Élève (Gauche) */}
          <div className="col-span-12 lg:col-span-8 bg-white rounded-[32px] p-8 shadow-sm border border-gray-100 flex gap-8 items-center">
            <div className="flex-1 space-y-4">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Information Générale</p>
              <div className="space-y-2">
                <div className="flex gap-4"><span className="text-sm font-medium text-gray-400 w-20">Nom :</span> <span className="font-black text-[#0f3d6e] uppercase">{student.name}</span></div>
                <div className="flex gap-4"><span className="text-sm font-medium text-gray-400 w-20">Prénom :</span> <span className="font-black text-[#0f3d6e] uppercase">{student.firstName}</span></div>
                <div className="flex gap-4"><span className="text-sm font-medium text-gray-400 w-20">Né (e) le :</span> <span className="font-black text-[#0f3d6e]">{student.birthDate}</span></div>
                <div className="flex gap-4"><span className="text-sm font-medium text-gray-400 w-20">Matricule :</span> <span className="font-black text-[#0f3d6e]">{student.matricule}</span></div>
                <div className="flex gap-4"><span className="text-sm font-medium text-gray-400 w-20">Classe :</span> <span className="font-black text-[#0f3d6e]">{student.class}</span></div>
              </div>
            </div>
            <div className="w-48 h-48 rounded-3xl overflow-hidden border-4 border-white shadow-xl">
               <img src={student.photo} className="w-full h-full object-cover" alt="" />
            </div>
          </div>

          {/* Bloc Enseignant & Paiement (Droite) */}
          <div className="col-span-12 lg:col-span-4 space-y-4">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">L'enseignant</p>
                    <h3 className="font-black text-[#0f3d6e]">{student.teacher}</h3>
                    <p className="text-[9px] text-orange-400 font-bold uppercase">Abomey-calavi, 51516451</p>
                </div>
                <div className="h-10 w-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-500">
                    <User size={20} />
                </div>
            </div>
            <button className="w-full bg-[#0084ff] text-white py-4 rounded-2xl font-black text-sm shadow-xl shadow-blue-100 flex items-center justify-center gap-2 hover:bg-blue-600 transition-all">
                <CreditCard size={18} /> Payer la scolarité
            </button>
          </div>
        </div>

        {/* --- SECTION ACTIONS BULLETIN --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 flex items-center justify-between shadow-sm cursor-pointer">
                <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Evaluation trimestrielle</p>
                    <p className="text-sm font-bold text-gray-700">Filtrer les bulletins par trimestre</p>
                </div>
                <ChevronDown size={20} className="text-gray-400" />
            </div>
            <button className="bg-[#0084ff] text-white p-6 rounded-2xl flex items-center justify-center gap-4 shadow-xl shadow-blue-100 hover:scale-[1.01] transition-transform">
                <div className="p-2 bg-white/20 rounded-lg"><User size={24} /></div>
                <span className="font-black text-lg">Télécharger mon bulletin</span>
            </button>
        </div>

        {/* --- LE BULLETIN (TABLEAU OFFICIEL) --- */}
        <div className="bg-white rounded-[40px] shadow-2xl border border-gray-100 overflow-hidden">
            <div className="p-4 bg-gray-50/50 border-b flex justify-between items-center">
                <span className="text-xs font-black text-[#0f3d6e] uppercase tracking-widest px-4">Bulletin</span>
                <button className="p-2 hover:bg-gray-100 rounded-full"><Printer size={16} className="text-gray-400" /></button>
            </div>

            <div className="p-10 space-y-10">
                {/* En-tête Titre Bulletin */}
                <div className="text-center space-y-1">
                    <h2 className="text-blue-500 font-black text-sm uppercase">Evaluation Sommative Trimestrielle N°....................................................................................</h2>
                    <h2 className="text-blue-500 font-black text-sm uppercase">Ou sommative du mois de ............................................................................................................</h2>
                </div>

                {/* TABLEAU I : NOTES */}
                <div className="space-y-4">
                    <h3 className="text-center font-black text-[#0f3d6e] text-xl">I - CONNAISSANCE ET HABILLETÉS</h3>
                    <div className="border-2 border-gray-100 rounded-2xl overflow-hidden">
                        <table className="w-full text-sm">
                            <thead className="bg-[#f8fafc] text-[#0f3d6e] font-black uppercase text-[10px]">
                                <tr className="border-b-2 border-gray-100">
                                    <th className="px-8 py-4 border-r-2 border-gray-100 text-left">Champ de formation</th>
                                    <th className="px-8 py-4 border-r-2 border-gray-100 w-32 text-center">Note</th>
                                    <th className="px-8 py-4 border-r-2 border-gray-100 w-24 text-center">Sur</th>
                                    <th className="px-8 py-4 text-left">Appréciation</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y-2 divide-gray-100 text-gray-700">
                                {subjects.map((sub, i) => (
                                    <tr key={i} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-8 py-3 border-r-2 border-gray-100 font-bold">{sub}</td>
                                        <td className="px-8 py-3 border-r-2 border-gray-100 text-center font-black text-blue-600"></td>
                                        <td className="px-8 py-3 border-r-2 border-gray-100 text-center font-black text-gray-400">20</td>
                                        <td className="px-8 py-3 italic text-xs"></td>
                                    </tr>
                                ))}
                                <tr className="bg-gray-50 font-black text-[#0f3d6e]">
                                    <td className="px-8 py-5 border-r-2 border-gray-100 text-right uppercase">TOTAL</td>
                                    <td className="px-8 py-5 border-r-2 border-gray-100"></td>
                                    <td className="px-8 py-5 border-r-2 border-gray-100 text-center">280</td>
                                    <td></td>
                                </tr>
                                <tr className="font-black text-[#0f3d6e] border-t-2 border-gray-100">
                                    <td colSpan={4} className="px-8 py-5">Rang :</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* TABLEAU DOUBLE : SANCTION & MOYENNES */}
                <div className="grid grid-cols-2 border-2 border-gray-100 rounded-2xl overflow-hidden">
                    {/* Colonne Sanctions */}
                    <div className="grid grid-cols-5 border-r-2 border-gray-100 text-[9px] font-black uppercase text-center">
                        <div className="bg-gray-50 p-4 flex items-center justify-center border-r border-b">Sanction</div>
                        <div className="p-2 border-r border-b flex items-center justify-center leading-tight">Blame</div>
                        <div className="p-2 border-r border-b flex items-center justify-center leading-tight">Avertissement</div>
                        <div className="p-2 border-r border-b flex items-center justify-center leading-tight">Tableau d'honneur</div>
                        <div className="p-2 border-b flex items-center justify-center leading-tight">Félicitation</div>
                        {/* Ligne de données vide */}
                        <div className="p-6 border-r"></div><div className="p-6 border-r"></div><div className="p-6 border-r"></div><div className="p-6 border-r"></div><div className="p-6"></div>
                    </div>
                    {/* Colonne Moyennes */}
                    <div className="grid grid-cols-4 text-[9px] font-black uppercase text-center">
                        <div className="bg-gray-50 p-4 flex items-center justify-center border-r border-b">Moyennes</div>
                        <div className="p-2 border-r border-b flex items-center justify-center leading-tight">Moy. plus faible</div>
                        <div className="p-2 border-r border-b flex items-center justify-center leading-tight">Moy. de l'élève</div>
                        <div className="p-2 border-b flex items-center justify-center leading-tight">Moy. plus élevée</div>
                        {/* Ligne de données vide */}
                        <div className="p-6 border-r"></div><div className="p-6 border-r"></div><div className="p-6 border-r"></div><div className="p-6"></div>
                    </div>
                </div>

                {/* SECTION II : ATTITUDE */}
                <div className="space-y-4">
                    <h3 className="text-center font-black text-[#0f3d6e] text-lg uppercase">II - ATTITUDE</h3>
                    <div className="space-y-3 text-blue-500 font-bold text-xs">
                        <p>Conduite : ......................................................................................................................................................................................................</p>
                        <p>Assiduité : ......................................................................................................................................................................................................</p>
                        <p>Application : ......................................................................................................................................................................................................</p>
                    </div>
                </div>

                {/* SECTION III : RECOMMANDATION */}
                <div className="space-y-4">
                    <h3 className="text-center font-black text-[#0f3d6e] text-lg uppercase">III - RECOMMANDATION</h3>
                    <div className="h-28 bg-gray-50/50 rounded-2xl border-2 border-dashed border-gray-200"></div>
                </div>

                {/* SYMBOLE DE MÉRITE */}
                <div className="max-w-xl mx-auto border-2 border-[#0f3d6e] rounded-3xl p-8 space-y-6">
                    <p className="text-center font-black text-[#0f3d6e] uppercase text-sm tracking-widest">Symbole mérité par l'élève</p>
                    <div className="flex justify-around items-center opacity-30">
                        {/* Emojis et Formes comme sur l'image */}
                        <div className="text-4xl">😐</div>
                        <div className="w-12 h-12 rounded-full border-4 border-gray-400"></div>
                        <div className="w-12 h-12 rounded-full border-4 border-gray-400 relative overflow-hidden">
                             <div className="absolute top-0 left-0 w-1/2 h-full bg-gray-400"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </DashboardLayout>
  )
}