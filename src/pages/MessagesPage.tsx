
import { Send, Inbox, Archive, Search, Plus } from 'lucide-react'
import { DashboardLayout } from '../components/DashboardLayout'
import { useState } from 'react'
export function MessagesPage() {
  const [activeTab, setActiveTab] = useState<'inbox' | 'sent'>('inbox')
  return (
    <DashboardLayout role="admin">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Messagerie</h1>
        <button className="bg-[#0f3d6e] text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-[#0a2a4d]">
          <Plus className="h-4 w-4" /> Nouveau Message
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="space-y-2">
            <button
              onClick={() => setActiveTab('inbox')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'inbox' ? 'bg-[#0f3d6e] text-white' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <Inbox className="h-5 w-5" />
              <span className="font-medium">Boîte de réception</span>
              <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                3
              </span>
            </button>
            <button
              onClick={() => setActiveTab('sent')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'sent' ? 'bg-[#0f3d6e] text-white' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <Send className="h-5 w-5" />
              <span className="font-medium">Messages envoyés</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-50">
              <Archive className="h-5 w-5" />
              <span className="font-medium">Archives</span>
            </button>
          </div>
        </div>

        {/* Messages List */}
        <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-4 border-b border-gray-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher dans les messages..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0f3d6e]"
              />
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {[
              {
                from: 'M. Alapini (Parent)',
                subject: 'Absence de mon fils',
                time: 'Il y a 2h',
                unread: true,
              },
              {
                from: 'Mme. Tossa (Enseignante)',
                subject: 'Réunion pédagogique',
                time: 'Il y a 5h',
                unread: true,
              },
              {
                from: 'Direction Académique',
                subject: 'Calendrier examens',
                time: 'Hier',
                unread: false,
              },
            ].map((msg, idx) => (
              <div
                key={idx}
                className={`p-4 hover:bg-gray-50 cursor-pointer ${msg.unread ? 'bg-blue-50/30' : ''}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p
                        className={`font-medium ${msg.unread ? 'text-gray-900' : 'text-gray-600'}`}
                      >
                        {msg.from}
                      </p>
                      {msg.unread && (
                        <span className="h-2 w-2 bg-blue-500 rounded-full"></span>
                      )}
                    </div>
                    <p className="text-sm text-gray-900 mt-1">{msg.subject}</p>
                  </div>
                  <span className="text-xs text-gray-500">{msg.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
