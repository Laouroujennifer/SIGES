import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mail, Lock, ArrowRight } from 'lucide-react'
import logo from '../assets/logo.png'

// 1. Définition des 4 rôles autorisés
type UserRole = 'admin' | 'staff' | 'teacher' | 'parent';

export function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<UserRole>('admin')

  // 2. Liste des rôles pour l'affichage
  const roleOptions: { value: UserRole; label: string }[] = [
    { value: 'admin', label: 'Direction' },
    { value: 'staff', label: 'Personnel' },
    { value: 'teacher', label: 'Enseignant' },
    { value: 'parent', label: 'Parent' },
  ];

  const handleLogin = (e: FormEvent) => {
    e.preventDefault()
    // Redirection vers le dashboard correspondant au rôle choisi
    navigate(`/dashboard/${role}`)
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-[#0f3d6e] to-[#1e5a9e] flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        
        {/* Logo & Titre */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#fbbf24] rounded-2xl mb-4 shadow-lg overflow-hidden">
             <img 
                src={logo} 
                alt="Logo Le Triangle Divin" 
                className="h-10 w-10 object-contain" 
              />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">
            School Admin
          </h1>
          <p className="text-blue-200 text-sm font-medium">CS Le Triangle Divin - Cococodji</p>
        </div>

        {/* Card de Connexion */}
        <div className="bg-white rounded-[32px] shadow-2xl p-10 text-left">
          <h2 className="text-2xl font-black text-[#0f3d6e] mb-8 uppercase tracking-widest text-xs">Connexion</h2>

          <form onSubmit={handleLogin} className="space-y-6">
            
            {/* Sélection du Rôle (Grille de 2 colonnes pour 4 boutons) */}
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">
                Je suis :
              </label>
              <div className="grid grid-cols-2 gap-2">
                {roleOptions.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setRole(r.value)}
                    className={`py-3 px-4 rounded-xl text-xs font-black transition-all duration-200 ${
                      role === r.value 
                        ? 'bg-[#0f3d6e] text-white shadow-lg scale-[1.02]' 
                        : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Champ Email */}
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-[#0f3d6e]"
                  placeholder="votre.email@exemple.com"
                  required
                />
              </div>
            </div>

            {/* Champ Mot de passe */}
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Mot de passe</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-[#0f3d6e]"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {/* Options secondaires */}
            <div className="flex items-center justify-between text-xs font-bold">
              <label className="flex items-center gap-2 cursor-pointer text-gray-500">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                Se souvenir
              </label>
              <a href="#" className="text-blue-600 hover:underline">
                Mot de passe oublié ?
              </a>
            </div>

            {/* Bouton de validation */}
            <button
              type="submit"
              className="w-full bg-[#fbbf24] text-[#0f3d6e] py-5 rounded-[20px] font-black text-lg hover:bg-orange-500 transition-all flex items-center justify-center gap-3 shadow-xl shadow-orange-100 mt-4 group"
            >
              SE CONNECTER 
              <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>

        {/* Footer simple */}
        <p className="text-center text-blue-200/50 text-[10px] mt-8 uppercase font-bold tracking-[0.2em]">
          © 2024 École Le Triangle Divin - Bénin
        </p>
      </div>
    </div>
  )
}