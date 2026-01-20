import { ChevronLeft, ChevronRight, Download, Printer, Clock } from 'lucide-react'
import { DashboardLayout } from '../components/DashboardLayout'

export function TeacherSchedulePage() {
  const days = ['Lundi 21', 'Mardi 22', 'Mercredi 23', 'Jeudi 24', 'Vendredi 25', 'Samedi 26', 'Dimanche 27'];
  const hours = ['09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20'];

  // Simulation des cours du prof Oriel ENAN
  const scheduleData = [
    { day: 0, hour: '09', subject: 'Français', color: 'bg-green-50 border-green-500 text-green-700', time: '09:00 - 11:00' },
    { day: 1, hour: '11', subject: 'Mathématique', color: 'bg-orange-50 border-orange-500 text-orange-700', time: '11:00 - 12:00' },
    { day: 3, hour: '10', subject: 'Education Scientifique', color: 'bg-red-50 border-red-500 text-red-700', time: '10:00 - 12:00' },
    { day: 4, hour: '10', subject: 'Education Sociale', color: 'bg-yellow-50 border-yellow-500 text-yellow-700', time: '10:00 - 13:00' },
    { day: 1, hour: '15', subject: 'Cooking Class', color: 'bg-purple-50 border-purple-500 text-purple-700', time: '15:00 - 16:00' },
    { day: 3, hour: '15', subject: 'Education Sociale', color: 'bg-pink-50 border-pink-500 text-pink-700', time: '15:00 - 17:00' },
    { day: 4, hour: '15', subject: 'Français', color: 'bg-blue-50 border-blue-500 text-blue-700', time: '15:00 - 16:00' },
  ];

  return (
    <DashboardLayout role="teacher">
      <div className="max-w-[1400px] mx-auto text-left space-y-6">
        
        {/* HEADER DE LA PAGE */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-black text-[#0f3d6e]">Mon Emploi du Temps</h1>
            <p className="text-gray-500 font-medium text-sm text-left">Classe de CM1/B • Semaine en cours</p>
          </div>
          <div className="flex gap-3">
            <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-gray-50 shadow-sm font-bold text-sm transition-all">
              <Printer className="h-4 w-4" /> Imprimer
            </button>
            <button className="bg-[#0084ff] text-white px-6 py-2 rounded-xl flex items-center gap-2 hover:bg-blue-600 shadow-lg shadow-blue-100 font-bold text-sm transition-all">
              <Download className="h-4 w-4" /> Télécharger PDF
            </button>
          </div>
        </div>

        {/* CONTROLE DE SEMAINE ET FILTRES */}
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
                <button className="bg-gray-100 p-2 rounded-xl hover:bg-gray-200 transition-colors">Aujourd'hui</button>
                <div className="flex items-center ml-4">
                    <button className="p-2 hover:bg-gray-100 rounded-full"><ChevronLeft size={20}/></button>
                    <span className="px-4 font-black text-[#0f3d6e]">Oct 21 - 27, 2024</span>
                    <button className="p-2 hover:bg-gray-100 rounded-full"><ChevronRight size={20}/></button>
                </div>
            </div>
            <div className="flex bg-gray-100 p-1 rounded-xl">
                {['Année', 'Semaine', 'Mois', 'Jours'].map((mode) => (
                    <button key={mode} className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${mode === 'Semaine' ? 'bg-[#fbbf24] text-[#0f3d6e] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                        {mode}
                    </button>
                ))}
            </div>
        </div>

        {/* GRILLE DE L'EMPLOI DU TEMPS */}
        <div className="bg-white rounded-[32px] shadow-xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <div className="min-w-[1000px]">
              
              {/* Header de la grille */}
              <div className="grid grid-cols-8 border-b border-gray-100 bg-gray-50/50">
                <div className="p-4 flex items-center justify-center border-r border-gray-100">
                    <Clock size={18} className="text-gray-400" />
                </div>
                {days.map((day, i) => (
                  <div key={i} className={`p-4 text-center border-r border-gray-100 last:border-0`}>
                    <p className="text-xs font-black text-[#0f3d6e] uppercase tracking-tighter">{day}</p>
                  </div>
                ))}
              </div>

              {/* Corps de la grille */}
              <div className="relative">
                {/* Ligne rouge "Maintenant" (simulée) */}
                <div className="absolute top-[35%] left-0 w-full border-t-2 border-red-400 z-10 flex items-center">
                    <div className="w-2 h-2 bg-red-400 rounded-full -ml-1"></div>
                </div>

                {hours.map((hour) => (
                  <div key={hour} className="grid grid-cols-8 border-b border-gray-50 last:border-0">
                    {/* Colonne Heure */}
                    <div className="p-6 text-center border-r border-gray-100 bg-gray-50/30">
                        <span className="text-xs font-black text-gray-400">{hour}</span>
                    </div>

                    {/* Cellules des jours */}
                    {[0, 1, 2, 3, 4, 5, 6].map((dayIndex) => {
                      const lesson = scheduleData.find(l => l.day === dayIndex && l.hour === hour);
                      return (
                        <div key={dayIndex} className="p-1 border-r border-gray-50 last:border-0 min-h-[80px] relative group">
                          {lesson && (
                            <div className={`absolute inset-1 p-3 rounded-2xl border-l-4 shadow-sm transition-all group-hover:scale-[1.02] z-20 ${lesson.color}`}>
                                <div className="flex justify-between items-start mb-1">
                                    <span className="text-[10px] font-black uppercase opacity-60">{lesson.time}</span>
                                </div>
                                <p className="text-xs font-black leading-tight mb-1">{lesson.subject}</p>
                                {lesson.subject === 'Education Scientifique' && <p className="text-[9px] font-bold opacity-70">(écrit)</p>}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>

      </div>
    </DashboardLayout>
  )
}