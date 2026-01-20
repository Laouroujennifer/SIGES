import { DashboardLayout } from '../components/DashboardLayout'
import { Save, Download, ChevronDown, RotateCcw, User, Key,  UserCircle } from 'lucide-react'

export function TeacherGradesPage() {
  const subjects = [
    "Français communication orale", "Français Expression écrite", "Français Lecture", 
    "Français Orthographe", "Mathématique", "Education sociale (écrit)", 
    "Education sociale (Oral)", "Education sociale (Anglais)", 
    "Education Scientifique et Technologique (écrit)", 
    "Education Scientifique et Technologique (oral)", 
    "EA Poésie / Chant", "EA Conte / Couture", "EA Dessin", "EPS"
  ];

  return (
    <DashboardLayout role="teacher">
      <div className="max-w-[1400px] mx-auto space-y-6 text-left pb-10">
        
        {/* SECTION 1 : CARTES D'INFORMATION (TOP) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Carte Élève */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-2 bg-orange-50 text-orange-500 font-black text-xs rounded-bl-xl">CM2</div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">L'élève</p>
            <h2 className="text-lg font-black text-[#0f3d6e]">AVAVI Gildéric Donald</h2>
            <p className="text-[10px] text-orange-400 font-bold mt-1">12/09/2003 à Savè</p>
          </div>

          {/* Num EducMaster */}
          <InfoCard label="Num EducMaster" value="1903487" icon={User} color="text-blue-500" />
          
          {/* Mot de passe */}
          <InfoCard label="Mot de Passe" value="Aa3487e" icon={Key} color="text-purple-500" />

          {/* Parent */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Personne à contacter</p>
              <h3 className="font-black text-[#0f3d6e]">AVAVI Gilbert</h3>
              <p className="text-[10px] text-blue-500 font-bold mt-1">51516451</p>
            </div>
            <div className="h-10 w-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-500">
               <UserCircle size={24} />
            </div>
          </div>
        </div>

        {/* SECTION 2 : CONTENU PRINCIPAL (GRID 12 COLONNES) */}
        <div className="grid grid-cols-12 gap-6">
          
          {/* COLONNE GAUCHE : ACTIONS (3 cols) */}
          <div className="col-span-12 lg:col-span-3 space-y-4">
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <label className="text-[10px] font-black text-gray-400 uppercase block mb-2">Evaluation trimestrielle</label>
                <div className="flex items-center justify-between border-b pb-2 cursor-pointer">
                    <span className="text-sm font-bold text-gray-700">Filtrer les bulletins par trimestre</span>
                    <ChevronDown size={16} className="text-gray-400" />
                </div>
            </div>

            <button className="w-full bg-[#0f3d6e] text-white p-5 rounded-xl text-left shadow-lg shadow-blue-900/20 group hover:bg-[#164a82] transition-all">
                <p className="text-[10px] font-bold text-blue-300 uppercase mb-1">Ajouter une note sur le bulletin</p>
                <p className="text-xs font-medium opacity-80">Veillez ajouter une observation sur le bulletin</p>
            </button>

            <button className="w-full bg-[#0084ff] text-white p-5 rounded-xl text-left shadow-lg shadow-blue-200 group hover:bg-blue-600 transition-all">
                <p className="text-[10px] font-bold text-blue-100 uppercase mb-1 flex items-center justify-between">
                    Ajouter une observation <ChevronDown size={14} />
                </p>
                <p className="text-xs font-medium opacity-90">Veillez ajouter une observation sur le bulletin</p>
            </button>
          </div>

          {/* COLONNE DROITE : LE BULLETIN (9 cols) */}
          <div className="col-span-12 lg:col-span-9 bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            
            {/* Header du Bulletin */}
            <div className="p-4 border-b bg-gray-50/50 flex justify-between items-center">
                <span className="text-xs font-black text-[#0f3d6e] uppercase tracking-widest">Bulletin</span>
                <button className="p-2 hover:bg-gray-200 rounded-full transition-colors"><RotateCcw size={16} className="text-gray-400" /></button>
            </div>

            <div className="p-8 space-y-8">
                <div className="text-center space-y-1">
                    <h2 className="text-blue-500 font-black text-sm uppercase tracking-tighter">Evaluation Sommative Trimestrielle N°....................................................................................</h2>
                    <h2 className="text-blue-500 font-black text-sm uppercase tracking-tighter">Ou sommative du mois de ............................................................................................................</h2>
                </div>

                {/* I - CONNAISSANCE */}
                <div className="space-y-4">
                    <h3 className="text-center font-black text-[#0f3d6e] text-lg">I - CONNAISSANCE ET HABILLETÉS</h3>
                    <div className="border-2 border-gray-100 rounded-2xl overflow-hidden">
                        <table className="w-full text-sm">
                            <thead className="bg-[#f8fafc] text-[#0f3d6e] font-black uppercase text-[10px]">
                                <tr className="border-b-2 border-gray-100">
                                    <th className="px-6 py-4 border-r-2 border-gray-100 text-left">Champ de formation</th>
                                    <th className="px-6 py-4 border-r-2 border-gray-100 w-24">Note</th>
                                    <th className="px-6 py-4 border-r-2 border-gray-100 w-20">Sur</th>
                                    <th className="px-6 py-4">Appréciation</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y-2 divide-gray-100">
                                {subjects.map((sub, i) => (
                                    <tr key={i} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-3 border-r-2 border-gray-100 font-bold text-gray-600">{sub}</td>
                                        <td className="px-6 py-3 border-r-2 border-gray-100"><input type="text" className="w-full text-center bg-transparent border-none focus:ring-0 font-black" /></td>
                                        <td className="px-6 py-3 border-r-2 border-gray-100 text-center font-bold text-gray-400">20</td>
                                        <td className="px-6 py-3"><input type="text" className="w-full bg-transparent border-none focus:ring-0 italic text-xs" /></td>
                                    </tr>
                                ))}
                                <tr className="bg-gray-50 font-black text-[#0f3d6e]">
                                    <td className="px-6 py-4 border-r-2 border-gray-100 text-right uppercase">TOTAL</td>
                                    <td className="px-6 py-4 border-r-2 border-gray-100"></td>
                                    <td className="px-6 py-4 border-r-2 border-gray-100 text-center">280</td>
                                    <td></td>
                                </tr>
                                <tr className="font-black text-[#0f3d6e] border-t-2 border-gray-100">
                                    <td colSpan={4} className="px-6 py-4">Rang :</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* TABLEAU SANCTIONS / MOYENNES */}
                <div className="grid grid-cols-2 gap-0 border-2 border-gray-100 rounded-2xl overflow-hidden">
                    <div className="grid grid-cols-5 border-r-2 border-gray-100">
                        <div className="bg-gray-50 p-4 font-black text-[10px] uppercase flex items-center justify-center border-r border-b">Sanction</div>
                        <div className="p-2 text-[9px] font-black text-center border-r border-b">Blame</div>
                        <div className="p-2 text-[9px] font-black text-center border-r border-b">Avertissement</div>
                        <div className="p-2 text-[9px] font-black text-center border-r border-b">Tableau d'honneur</div>
                        <div className="p-2 text-[9px] font-black text-center border-b">Félicitation</div>
                        {/* Ligne vide pour saisie */}
                        <div className="p-4 border-r"></div><div className="p-4 border-r"></div><div className="p-4 border-r"></div><div className="p-4 border-r"></div><div className="p-4"></div>
                    </div>
                    <div className="grid grid-cols-4">
                        <div className="bg-gray-50 p-4 font-black text-[10px] uppercase flex items-center justify-center col-span-1 border-b border-r">Moyennes</div>
                        <div className="p-2 text-[9px] font-black text-center border-b border-r">Moy. plus faible</div>
                        <div className="p-2 text-[9px] font-black text-center border-b border-r">Moy. de l'élève</div>
                        <div className="p-2 text-[9px] font-black text-center border-b">Moy. plus élevée</div>
                         {/* Ligne vide pour saisie */}
                        <div className="p-4 border-r"></div><div className="p-4 border-r"></div><div className="p-4 border-r"></div><div className="p-4"></div>
                    </div>
                </div>

                {/* II - ATTITUDE */}
                <div className="space-y-4">
                    <h3 className="text-center font-black text-[#0f3d6e] text-lg">II - ATTITUDE</h3>
                    <div className="space-y-2 text-blue-500 font-bold text-xs">
                        <p>Conduite : ............................................................................................................................................................................</p>
                        <p>Assiduité : ............................................................................................................................................................................</p>
                        <p>Application : ........................................................................................................................................................................</p>
                    </div>
                </div>

                 {/* III - RECOMMANDATION */}
                 <div className="space-y-4">
                    <h3 className="text-center font-black text-[#0f3d6e] text-lg">III - RECOMMANDATION</h3>
                    <div className="h-24 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200"></div>
                </div>

                {/* SYMBOLE MÉRITE */}
                <div className="border-2 border-[#0f3d6e] rounded-xl p-6">
                    <p className="text-center font-black text-[#0f3d6e] mb-4 uppercase text-sm">Symbole mérité par l'élève</p>
                    <div className="flex justify-around items-center opacity-40">
                         <div className="h-10 w-10 border-2 border-gray-400 rounded-full flex items-center justify-center font-bold">😐</div>
                         <div className="h-10 w-10 border-2 border-gray-400 rounded-full"></div>
                         <div className="h-10 w-10 border-2 border-gray-400 rounded-full flex items-center justify-center overflow-hidden">
                             <div className="w-1/2 h-full bg-gray-400"></div>
                         </div>
                    </div>
                </div>

                {/* BOUTONS ACTIONS FINALES */}
                <div className="flex justify-end gap-4 pt-6 border-t">
                    <button className="bg-gray-100 text-gray-600 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-200 transition-all">
                        <Download size={18} /> Télécharger PDF
                    </button>
                    <button className="bg-[#fbbf24] text-[#0f3d6e] px-10 py-3 rounded-xl font-black flex items-center gap-2 shadow-lg shadow-orange-100 hover:bg-orange-400 transition-all">
                        <Save size={18} /> Enregistrer le bulletin
                    </button>
                </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

function InfoCard({ label, value, icon: Icon, color }: any) {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className={`h-10 w-10 rounded-xl bg-opacity-10 flex items-center justify-center ${color.replace('text', 'bg')}`}>
                <Icon size={20} className={color} />
            </div>
            <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">{label}</p>
                <h3 className="font-black text-[#0f3d6e]">{value}</h3>
                <p className="text-[9px] text-gray-300 font-bold mt-1 uppercase tracking-tighter">Créé le 05/04/23</p>
            </div>
        </div>
    )
}