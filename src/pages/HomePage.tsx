import { motion } from 'framer-motion'
import {
  ArrowRight,
  GraduationCap,
  Users,
  BookOpen,
  Shield,
  ChevronRight,
} from 'lucide-react'
import logo from '../assets/logo.png' // Vérifie bien l'extension (.png, .jpg, .svg)

import teacher from '../assets/teacher.webp' // Vérifie bien l'extension (.png, .jpg, .svg)
import { Link } from 'react-router-dom'
export function HomePage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-[#0f3d6e] p-1 rounded-lg flex items-center justify-center overflow-hidden">
  <img 
    src={logo} 
    alt="Logo Le Triangle Divin" 
    className="h-8 w-8 object-contain" 
  />
</div>
              <span className="text-3xl font-bold text-[#0f3d6e]">
                SIGES
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a
                href="#"
                className="text-gray-600 hover:text-[#0f3d6e] font-medium"
              >
                Accueil
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-[#0f3d6e] font-medium"
              >
                À propos
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-[#0f3d6e] font-medium"
              >
                Contact
              </a>
              <Link
                to="/login"
                className="bg-[#fbbf24] text-white px-5 py-2 rounded-full font-medium hover:bg-orange-500 transition-colors"
              >
                Connexion
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0f3d6e] text-white py-20 lg:py-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
              }}
            >
              <span className="inline-block px-4 py-1 rounded-full bg-blue-500/20 text-blue-200 text-sm font-semibold mb-6 border border-blue-400/20">
                Année Scolaire 2024-2025
              </span>
<p className="text-[#fbbf24] text-3xl lg:text-4xl font-semibold mb-4">
  Système Intégré de Gestion de l’Éducation Scolaire
</p>

<p className="text-base lg:text-lg text-blue-100 mb-8 max-w-lg leading-relaxed">
  SIGES est une plateforme académique destinée à moderniser la gestion scolaire
  en facilitant l’organisation des inscriptions, le suivi des élèves et la
  coordination administrative au sein des établissements éducatifs.
</p>


              <div className="flex flex-wrap gap-4">
                <Link
                  to="/login"
                  className="bg-[#fbbf24] text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-orange-500 transition-colors flex items-center gap-2 shadow-lg shadow-orange-500/20"
                >
                  Accéder au Portail <ArrowRight className="h-5 w-5" />
                </Link>
                <button className="bg-white/10 backdrop-blur-sm text-white border border-white/20 px-8 py-3 rounded-lg font-bold text-lg hover:bg-white/20 transition-colors">
                  En savoir plus
                </button>
              </div>
            </motion.div>
            <motion.div
              initial={{
                opacity: 0,
                x: 20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.2,
              }}
              className="relative hidden lg:block"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10">
               <img
  src={teacher}
  alt="Élèves de l'École Le Triangle Divin"
  className="w-full h-auto object-cover"
/>
                <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 to-transparent p-8">
                  <p className="text-white font-medium">
                    "L'éducation est l'arme la plus puissante pour changer le
                    monde."
                  </p>
                </div>
              </div>
              {/* Floating Stats Card */}
              <div className="absolute -bottom-6 -left-6 bg-white text-gray-800 p-6 rounded-xl shadow-xl max-w-xs animate-bounce-slow">
                <div className="flex items-center gap-4 mb-2">
                  <div className="bg-green-100 p-2 rounded-full">
                    <Users className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Total Élèves</p>
                    <p className="text-2xl font-bold">500+</p>
                  </div>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2 mt-2">
                  <div className="bg-green-500 h-2 rounded-full w-[85%]"></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Access Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Accès Rapide par Profil
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Connectez-vous à votre espace dédié pour accéder aux outils et
              informations qui vous concernent.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: 'Administration',
                icon: Shield,
                color: 'bg-blue-500',
                desc: 'Gestion administrative, financière et supervision globale',
                link: '/dashboard/admin',
              },
              {
                title: 'Enseignants',
                icon: BookOpen,
                color: 'bg-orange-500',
                desc: 'Gestion des classes, notes et absences',
                link: '/dashboard/teacher',
              },
              {
                title: 'Parents',
                icon: Users,
                color: 'bg-green-500',
                desc: 'Suivi scolaire et communication',
                link: '/dashboard/parent',
              },
            ].map((item, index) => (
              <Link to={item.link} key={index}>
                <motion.div
                  whileHover={{
                    y: -5,
                  }}
                  className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100 group cursor-pointer h-full"
                >
                  <div
                    className={`${item.color} w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-white shadow-lg group-hover:scale-110 transition-transform`}
                  >
                    <item.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 mb-6 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                  <div className="flex items-center text-[#0f3d6e] font-semibold group-hover:translate-x-2 transition-transform">
                    Accéder <ChevronRight className="h-4 w-4 ml-1" />
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="h-8 w-8 text-[#fbbf24]" />
                <span className="text-2xl font-bold">Le Triangle Divin</span>
              </div>
              <p className="text-gray-400 max-w-sm">
                Une éducation de qualité pour former les leaders de demain.
                Excellence, Intégrité et Innovation.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#fbbf24]">Liens Rapides</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    À propos
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Admissions
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Actualités
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-[#fbbf24]">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Cococodji, Bénin</li>
                <li>contact@triangledivin.bj</li>
                <li>+229 00 00 00 00</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-center items-center gap-4 text-sm text-gray-500">
            <p>
              © 2024 École Primaire Le Triangle Divin. Tous droits réservés.
            </p>
            
          </div>
        </div>
      </footer>
    </div>
  )
}
