import React, { useState } from 'react'
import { DashboardLayout } from '../components/DashboardLayout'
import {
  Save,
  Upload,
  User,
  Calendar,
  MapPin,
 
  Shield,
  ArrowLeft,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
export function StudentEnrollment() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('personal')
  return (
    <DashboardLayout role="staff">
      <div className="max-w-5xl mx-auto pb-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 text-gray-500" />
            </button>
            <div>
              <h1 className="text-2xl font-black text-[#0f3d6e]">
                Nouvelle Inscription
              </h1>
              <p className="text-gray-500 font-medium text-sm">
                Année Scolaire 2024-2025
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="px-6 py-3 bg-white border border-gray-200 text-gray-600 font-bold rounded-xl hover:bg-gray-50 transition-colors">
              Annuler
            </button>
            <button className="px-8 py-3 bg-[#fbbf24] text-[#0f3d6e] font-black rounded-xl shadow-lg shadow-orange-100 hover:bg-orange-400 transition-colors flex items-center gap-2">
              <Save className="h-5 w-5" /> Enregistrer
            </button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-8">
          {/* Sidebar Navigation */}
          <div className="col-span-12 md:col-span-3 space-y-2">
            {[
              {
                id: 'personal',
                label: 'Infos Personnelles',
                icon: User,
              },
              {
                id: 'academic',
                label: 'Scolarité',
                icon: Shield,
              },
              {
                id: 'parents',
                label: 'Responsables',
                icon: UsersIcon,
              },
              {
                id: 'medical',
                label: 'Santé & Divers',
                icon: HeartIcon,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left p-4 rounded-xl font-bold text-sm flex items-center gap-3 transition-all ${activeTab === tab.id ? 'bg-[#0f3d6e] text-white shadow-lg shadow-blue-900/20' : 'bg-white text-gray-500 hover:bg-gray-50'}`}
              >
                <tab.icon
                  className={`h-5 w-5 ${activeTab === tab.id ? 'text-[#fbbf24]' : 'text-gray-400'}`}
                />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Form Content */}
          <div className="col-span-12 md:col-span-9 space-y-6">
            {/* Photo Upload Section */}
            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 flex items-center gap-8">
              <div className="h-32 w-32 bg-gray-100 rounded-full flex items-center justify-center border-4 border-white shadow-md overflow-hidden relative group cursor-pointer">
                <User className="h-12 w-12 text-gray-300" />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Upload className="h-8 w-8 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-black text-[#0f3d6e] text-lg mb-1">
                  Photo de l'élève
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  Format JPG ou PNG. Max 2MB.
                </p>
                <div className="flex gap-3">
                  <button className="px-4 py-2 bg-blue-50 text-blue-600 font-bold rounded-lg text-sm hover:bg-blue-100 transition-colors">
                    Télécharger
                  </button>
                  <button className="px-4 py-2 text-red-500 font-bold rounded-lg text-sm hover:bg-red-50 transition-colors">
                    Supprimer
                  </button>
                </div>
              </div>
            </div>

            {/* Personal Info Form */}
            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
              <h3 className="font-black text-[#0f3d6e] text-lg mb-6 flex items-center gap-2">
                <User className="h-5 w-5 text-[#fbbf24]" /> Informations de
                l'élève
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Nom de famille
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-[#0f3d6e] outline-none font-bold text-gray-700"
                    placeholder="Ex: KOUASSI"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Prénoms
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-[#0f3d6e] outline-none font-bold text-gray-700"
                    placeholder="Ex: Jean-Paul"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Date de naissance
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="date"
                      className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-[#0f3d6e] outline-none font-bold text-gray-700"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Lieu de naissance
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-[#0f3d6e] outline-none font-bold text-gray-700"
                      placeholder="Ex: Cotonou"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Sexe
                  </label>
                  <div className="flex gap-4">
                    <label className="flex-1 cursor-pointer">
                      <input
                        type="radio"
                        name="gender"
                        className="peer sr-only"
                      />
                      <div className="w-full py-3 bg-gray-50 rounded-xl text-center font-bold text-gray-500 peer-checked:bg-blue-50 peer-checked:text-blue-600 peer-checked:ring-2 peer-checked:ring-blue-500 transition-all">
                        Masculin
                      </div>
                    </label>
                    <label className="flex-1 cursor-pointer">
                      <input
                        type="radio"
                        name="gender"
                        className="peer sr-only"
                      />
                      <div className="w-full py-3 bg-gray-50 rounded-xl text-center font-bold text-gray-500 peer-checked:bg-pink-50 peer-checked:text-pink-600 peer-checked:ring-2 peer-checked:ring-pink-500 transition-all">
                        Féminin
                      </div>
                    </label>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Nationalité
                  </label>
                  <select className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-[#0f3d6e] outline-none font-bold text-gray-700">
                    <option>Béninoise</option>
                    <option>Togolaise</option>
                    <option>Ivoirienne</option>
                    <option>Française</option>
                    <option>Autre</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Academic Info */}
            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
              <h3 className="font-black text-[#0f3d6e] text-lg mb-6 flex items-center gap-2">
                <Shield className="h-5 w-5 text-[#fbbf24]" /> Informations
                Scolaires
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Classe demandée
                  </label>
                  <select className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-[#0f3d6e] outline-none font-bold text-gray-700">
                    <option>CI (Cours d'Initiation)</option>
                    <option>CP (Cours Préparatoire)</option>
                    <option>CE1 (Cours Élémentaire 1)</option>
                    <option>CE2 (Cours Élémentaire 2)</option>
                    <option>CM1 (Cours Moyen 1)</option>
                    <option>CM2 (Cours Moyen 2)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    Numéro Matricule
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-gray-100 border-none rounded-xl font-bold text-gray-500 cursor-not-allowed"
                    value="GÉNÉRÉ AUTOMATIQUEMENT"
                    disabled
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    École de provenance
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-[#0f3d6e] outline-none font-bold text-gray-700"
                    placeholder="Laisser vide si première inscription"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
// Helper icons
function UsersIcon(props: any) {
  return <User className={props.className} />
}
function HeartIcon(props: any) {
  return <User className={props.className} />
}
