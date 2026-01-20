import { useState } from 'react'
import { DashboardLayout } from '../components/DashboardLayout'
import { ChevronDown, X } from 'lucide-react'
import mtnLogo from '../assets/mtn.png'
import moovLogo from '../assets/moov.png'

export function ParentPayment() {
  const [selectedMethod, setSelectedMethod] = useState<'mtn' | 'moov' | 'visa'>('mtn')

  return (
    <DashboardLayout role="parent">
      <div className="max-w-xl mx-auto py-10 text-left">
        
        {/* FORMULAIRE DE PAIEMENT (Fidèle à l'image) */}
        <div className="bg-white rounded-[32px] shadow-2xl border border-gray-100 p-10 relative">
          {/* Bouton fermer en haut à droite comme sur l'image */}
          <button className="absolute top-6 right-8 text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>

          <form className="space-y-6">
            {/* 1. Information Générale */}
            <div>
              <label className="block text-sm font-black text-gray-800 mb-2">Information générale</label>
              <input 
                type="text" 
                placeholder="Nom et prénoms de l'élève" 
                className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0084ff] outline-none font-medium text-sm"
              />
            </div>

            {/* 2. Numéro Matricule */}
            <div>
              <label className="block text-sm font-black text-gray-800 mb-2">Numéro matricule</label>
              <input 
                type="text" 
                placeholder="Matricule" 
                className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0084ff] outline-none font-medium text-sm"
              />
            </div>

            {/* 3. Catégorie */}
            <div>
              <label className="block text-sm font-black text-gray-800 mb-2">Catégorie</label>
              <div className="relative">
                <select className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0084ff] outline-none font-medium text-sm appearance-none text-gray-500">
                  <option>Tranche du payement</option>
                  <option>Totalité</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              </div>
            </div>

            {/* 4. Motif de payement */}
            <div>
              <label className="block text-sm font-black text-gray-800 mb-2">Motif de payement <span className="text-red-500">*</span></label>
              <div className="relative">
                <select className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0084ff] outline-none font-medium text-sm appearance-none text-gray-500">
                  <option>Sélectionnez le motif</option>
                  <option>Scolarité</option>
                  <option>Cantine</option>
                  <option>Transport</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              </div>
            </div>

            {/* 5. Mode de payement */}
            <div>
              <label className="block text-sm font-black text-gray-800 mb-3">Mode de payement <span className="text-red-500">*</span></label>
              <div className="grid grid-cols-3 gap-4">
                {/* MTN */}
              {/* Bouton MTN */}
    <button 
      type="button"
      onClick={() => setSelectedMethod('mtn')}
      className={`flex items-center justify-center p-4 border-2 rounded-2xl transition-all ${selectedMethod === 'mtn' ? 'border-blue-500 bg-blue-50/30' : 'border-gray-100 hover:border-gray-200'}`}
    >
      <img src={mtnLogo} alt="MTN" className="h-8 object-contain" />
    </button>

    {/* Bouton MOOV */}
    <button 
       type="button"
       onClick={() => setSelectedMethod('moov')}
       className={`flex items-center justify-center p-4 border-2 rounded-2xl transition-all ${selectedMethod === 'moov' ? 'border-blue-500 bg-blue-50/30' : 'border-gray-100 hover:border-gray-200'}`}
    >
      <img src={moovLogo} alt="Moov" className="h-8 object-contain" />
    </button>

                {/* VISA */}
                <button 
                   type="button"
                   onClick={() => setSelectedMethod('visa')}
                   className={`flex items-center justify-center p-4 border-2 rounded-2xl transition-all ${selectedMethod === 'visa' ? 'border-blue-500 bg-blue-50/30' : 'border-gray-100 hover:border-gray-200'}`}
                >
                  <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-6 object-contain" />
                </button>
              </div>
            </div>

            {/* 6. Numéro avec Drapeau Bénin */}
            <div>
              <label className="block text-sm font-black text-gray-800 mb-2">Numéro <span className="text-red-500">*</span></label>
              <div className="flex border border-gray-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-[#0084ff]">
                <div className="bg-gray-50 px-4 py-4 flex items-center gap-2 border-r border-gray-100">
                  <span className="text-lg">🇧🇯</span>
                  <span className="text-sm font-bold text-gray-600">+229</span>
                </div>
                <input 
                  type="tel" 
                  placeholder="53917129" 
                  className="w-full p-4 outline-none font-bold text-gray-700"
                />
              </div>
            </div>

            {/* Bouton Payer */}
            <button className="w-full bg-[#0084ff] text-white py-5 rounded-[20px] font-black text-xl shadow-xl shadow-blue-100 mt-4 hover:bg-blue-600 transition-all">
              Payer
            </button>
          </form>
        </div>

      </div>
    </DashboardLayout>
  )
}