import React from 'react';
import {
  Brain,
  Users,
  Shield,
  Smartphone,
  Mic,
  Heart,
  ChevronRight
} from "lucide-react";

export const About: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      {/* HERO STORYTELLING */}
      <section className="relative overflow-hidden bg-white pt-20 pb-24 lg:pt-32 lg:pb-40">
        <div className="absolute top-20 left-10 w-72 h-72 bg-helia-coral/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-helia-orange/20 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute top-1/2 left-1/2 w-80 h-80 bg-helia-pink/15 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-helia-orange/20 text-helia-pink font-semibold text-sm mb-6">
            Notre Histoire
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-gray-900 mb-8 leading-tight">
            Parce que personne
            <span className="block mt-4 bg-clip-text text-transparent bg-gradient-to-r from-helia-coral to-helia-pink">
              ne devrait rester isolé
            </span>
            <span className="block mt-4 bg-clip-text text-transparent bg-gradient-to-r from-helia-coral to-helia-pink">
              à l'ère du numérique
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed max-w-3xl mx-auto">
            Hélia est née d'une observation simple : nos aînés et les personnes
            à mobilité réduite méritent une technologie qui s'adapte à eux, et
            non l'inverse.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="bg-gradient-to-br from-helia-coral/10 to-helia-pink/10 backdrop-blur-md rounded-2xl p-6 border border-helia-coral/20 hover:border-helia-coral/40 transition-all">
              <div className="text-4xl font-bold text-helia-coral mb-2">
                2.5M+
              </div>
              <div className="text-gray-700">Seniors isolés en France</div>
            </div>
            <div className="bg-gradient-to-br from-helia-orange/10 to-helia-coral/10 backdrop-blur-md rounded-2xl p-6 border border-helia-orange/20 hover:border-helia-orange/40 transition-all">
              <div className="text-4xl font-bold text-helia-orange mb-2">67%</div>
              <div className="text-gray-700">Se sentent exclus du numérique</div>
            </div>
            <div className="bg-gradient-to-br from-helia-magenta/10 to-helia-purple/10 backdrop-blur-md rounded-2xl p-6 border border-helia-magenta/20 hover:border-helia-magenta/40 transition-all">
              <div className="text-4xl font-bold text-helia-magenta mb-2">1 solution</div>
              <div className="text-gray-700">Pour toute la famille</div>
            </div>
          </div>
        </div>

        <div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer"
          onClick={() => {
            const nextSection = document.getElementById('problem-section');
            nextSection?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <ChevronRight className="w-8 h-8 text-helia-coral transform rotate-90" />
        </div>
      </section>

      {/* PROBLEM SECTION */}
      <section id="problem-section" className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-helia-purple font-bold text-sm uppercase tracking-wide mb-4 block">
                Le Constat
              </span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">
                La technologie devrait rapprocher,
                <span className="text-helia-coral"> pas éloigner</span>
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  <strong className="text-gray-900">Marguerite, 78 ans,</strong>{" "}
                  possède un smartphone mais n'ose pas l'utiliser. Trop
                  complexe, trop d'applications, trop de mots de passe. Elle
                  préfère rester seule plutôt que de demander de l'aide...
                  encore une fois.
                </p>
                <p>
                  <strong className="text-gray-900">Jean, 65 ans,</strong>{" "}
                  mobilité réduite, passe des heures à gérer ses rendez-vous
                  médicaux, ses médicaments, ses courses. Il rêve d'une solution
                  qui comprend vraiment ses besoins.
                </p>
                <p className="text-xl font-semibold text-helia-purple">
                  Et si la technologie pouvait être aussi simple qu'une
                  conversation avec un ami ?
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-helia-coral/20 to-helia-purple/20 flex items-center justify-center overflow-hidden">
                <img
                  src="/seniorEnFamille.png"
                  alt="Senior en famille"
                  className="w-full h-full object-cover rounded-xl shadow-lg transform scale-100 hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-helia-orange/30 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SOLUTION OVERHAUL: INVISIBLE TECHNOLOGY */}
      <section className="py-32 bg-gray-50 relative overflow-hidden">
        {/* Background Shapes */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-helia-purple/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-helia-coral/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Header Vision */}
          <div className="text-center mb-24 max-w-4xl mx-auto">
            <span className="text-helia-purple font-bold text-sm uppercase tracking-wide mb-4 block">
              Notre Vision
            </span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-gray-900 mb-8">
              La technologie <span className="text-transparent bg-clip-text bg-gradient-to-r from-helia-purple to-helia-magenta">invisible</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
              Nous avons supprimé les interfaces complexes, les menus infinis et les claviers minuscules. 
              Avec Hélia, l'écran disparaît pour laisser place à l'humain.
            </p>
          </div>

          <div className="space-y-32">
            
            {/* FEATURE 1: SENIOR EXPERIENCE (Voice First) */}
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2 relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-helia-coral to-helia-pink rounded-3xl transform rotate-3 group-hover:rotate-6 transition-transform opacity-20"></div>
                <img 
                  src="/helia_phone_hold.png" 
                  alt="Tablet Interface" 
                  className="relative rounded-3xl shadow-2xl z-10 border-4 border-white"
                />
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg z-20 flex items-center gap-3 animate-bounce-slow">
                  <div className="bg-helia-coral/20 p-2 rounded-full">
                    <Mic className="text-helia-coral w-6 h-6" />
                  </div>
                  <span className="font-bold text-gray-800">"Hélia, appelle ma fille"</span>
                </div>
              </div>
              <div className="lg:w-1/2">
                <div className="w-16 h-16 bg-helia-coral/10 rounded-2xl flex items-center justify-center mb-6">
                  <Brain className="w-8 h-8 text-helia-coral" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Pour les Seniors :<br/>La simplicité de la voix</h3>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Plus besoin de toucher l'écran ou de comprendre des icônes abstraites. Hélia comprend le langage naturel, l'hésitation et le contexte.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-helia-coral rounded-full mr-3"></span>
                    Commandes vocales intuitives
                  </li>
                  <li className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-helia-coral rounded-full mr-3"></span>
                    Contraste adapté et typographie lisible
                  </li>
                  <li className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-helia-coral rounded-full mr-3"></span>
                    Aucun apprentissage nécessaire
                  </li>
                </ul>
              </div>
            </div>

            {/* FEATURE 2: FAMILY EXPERIENCE (App Companion) */}
            <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
              <div className="lg:w-1/2 relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-helia-purple to-helia-magenta rounded-3xl transform -rotate-3 group-hover:-rotate-6 transition-transform opacity-20"></div>
                <img 
                  src="/family.jpg" 
                  alt="Family" 
                  className="relative rounded-3xl shadow-2xl z-10 border-4 border-white"
                />
                 <div className="absolute top-10 -right-6 bg-white p-4 rounded-xl shadow-lg z-20 flex items-center gap-3">
                  <div className="bg-helia-purple/20 p-2 rounded-full">
                    <Heart className="text-helia-purple w-6 h-6" />
                  </div>
                  <span className="font-bold text-gray-800">Mamie va bien ❤️</span>
                </div>
              </div>
              <div className="lg:w-1/2">
                <div className="w-16 h-16 bg-helia-purple/10 rounded-2xl flex items-center justify-center mb-6">
                  <Smartphone className="w-8 h-8 text-helia-purple" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Pour la Famille :<br/>Le lien, où que vous soyez</h3>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Une application compagnon pour les enfants et petits-enfants. Partagez des photos, gérez les rendez-vous médicaux et veillez sur vos proches à distance.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-helia-purple rounded-full mr-3"></span>
                    Fil d'actualité familial privé
                  </li>
                  <li className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-helia-purple rounded-full mr-3"></span>
                    Gestion administrative déléguée
                  </li>
                  <li className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-helia-purple rounded-full mr-3"></span>
                    Notifications de bien-être
                  </li>
                </ul>
              </div>
            </div>

             {/* FEATURE 3: SECURITY & TRUST */}
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2 relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-helia-orange to-helia-coral rounded-3xl transform rotate-2 group-hover:rotate-4 transition-transform opacity-20"></div>
                <img 
                  src="/security.jpg" 
                  alt="Security Shield" 
                  className="relative rounded-3xl shadow-2xl z-10 border-4 border-white"
                />
              </div>
              <div className="lg:w-1/2">
                <div className="w-16 h-16 bg-helia-orange/10 rounded-2xl flex items-center justify-center mb-6">
                  <Shield className="w-8 h-8 text-helia-orange" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Confiance Absolue :<br/>Données et Sécurité</h3>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Parce que la vie privée de nos aînés est sacrée, Hélia est construite comme un coffre-fort numérique.
                </p>
                <div className="grid grid-cols-1 gap-4">
                  <div className="flex items-start bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                     <Users className="w-6 h-6 text-helia-orange mt-1 mr-3" />
                     <div>
                        <h4 className="font-bold text-gray-900">Réseau Fermé</h4>
                        <p className="text-sm text-gray-500">Seuls les membres invités par la famille peuvent interagir.</p>
                     </div>
                  </div>
                  <div className="flex items-start bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                     <Shield className="w-6 h-6 text-helia-orange mt-1 mr-3" />
                     <div>
                        <h4 className="font-bold text-gray-900">Chiffrement RGPD</h4>
                        <p className="text-sm text-gray-500">Toutes les données de santé et conversations sont chiffrées de bout en bout.</p>
                     </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
      
      {/* TEAM SECTION */}
      <section className="py-32 bg-gradient-to-br from-helia-purple/10 to-helia-magenta/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <span className="text-helia-purple font-bold text-sm uppercase tracking-wide mb-4 block">
              L'Équipe
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
              Les créateurs de Hélia
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Une équipe passionnée, humaine et créative qui a conçu Hélia de A à Z.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
            {/* Anastasiia */}
            <div className="bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 text-center flex flex-col items-center">
              <div className="w-32 h-32 mb-4 rounded-full overflow-hidden border-4 border-helia-purple/20">
                <img
                  src="/team/anastasiia.png"
                  alt="Anastasiia"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Anastasiia</h3>
              <p className="text-gray-600 mt-2 font-medium">Développeuse Web</p>
              <p className="text-gray-500 text-sm mt-1">Diagramme UML</p>
              <div className="mt-3 inline-block bg-helia-purple/10 px-3 py-1 rounded-full">
                <span className="text-helia-purple text-xs font-bold">UX/UI & Front-End</span>
              </div>
            </div>

            {/* Wylan */}
            <div className="bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 text-center flex flex-col items-center">
              <div className="w-32 h-32 mb-4 rounded-full overflow-hidden border-4 border-helia-purple/20">
                <img
                  src="/team/wylan.png"
                  alt="Wylan"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Wylan</h3>
              <p className="text-gray-600 mt-2 font-medium">Business Developer</p>
              <div className="mt-3 inline-block bg-helia-purple/10 px-3 py-1 rounded-full">
                <span className="text-helia-purple text-xs font-bold">Business Model</span>
              </div>
            </div>

            {/* Kaia */}
            <div className="bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 text-center flex flex-col items-center">
               <div className="w-32 h-32 mb-4 rounded-full overflow-hidden border-4 border-helia-purple/20">
                <img
                  src="/team/kaia.png"
                  alt="Kaïa"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Kaïa</h3>
              <p className="text-gray-600 mt-2 font-medium">Adjointe Chef de Projet</p>
              <p className="text-gray-500 text-sm mt-1">UX/UI & UML</p>
              <div className="mt-3 inline-block bg-helia-purple/10 px-3 py-1 rounded-full">
                <span className="text-helia-purple text-xs font-bold">Web Design</span>
              </div>
            </div>

            {/* Pierre */}
            <div className="bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 text-center flex flex-col items-center">
               <div className="w-32 h-32 mb-4 rounded-full overflow-hidden border-4 border-helia-purple/20">
                <img
                  src="/team/pierre.png"
                  alt="Pierre"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Pierre</h3>
              <p className="text-gray-600 mt-2 font-medium">Chef de Projet</p>
              <p className="text-gray-500 text-sm mt-1">UX/UI Designer</p>
              <div className="mt-3 inline-block bg-helia-purple/10 px-3 py-1 rounded-full">
                <span className="text-helia-purple text-xs font-bold">App Design & Business</span>
              </div>
            </div>

            {/* Florian */}
            <div className="bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 text-center flex flex-col items-center">
               <div className="w-32 h-32 mb-4 rounded-full overflow-hidden border-4 border-helia-purple/20">
                <img
                  src="/team/florian.png"
                  alt="Florian"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Florian</h3>
              <p className="text-gray-600 mt-2 font-medium">Développeur Web</p>
              <div className="mt-3 inline-block bg-helia-purple/10 px-3 py-1 rounded-full">
                <span className="text-helia-purple text-xs font-bold">Intégration & Support</span>
              </div>
            </div>

            {/* Clement */}
            <div className="bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 text-center flex flex-col items-center">
               <div className="w-32 h-32 mb-4 rounded-full overflow-hidden border-4 border-helia-purple/20">
                <img
                  src="/team/clement.png"
                  alt="Clément"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Clément</h3>
              <p className="text-gray-600 mt-2 font-medium">Resp. Communication</p>
              <div className="mt-3 inline-block bg-helia-purple/10 px-3 py-1 rounded-full">
                <span className="text-helia-purple text-xs font-bold">Image & Diffusion</span>
              </div>
            </div>
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-helia-coral/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-helia-orange/20 rounded-full blur-3xl animate-pulse delay-500"></div>
      </section>
    </div>
  );
};