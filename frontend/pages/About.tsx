import React, { useState } from "react";
import {
  ArrowRight,
  Heart,
  Brain,
  MessageCircle,
  Smartphone,
  Users,
  Zap,
  Shield,
  Video,
  ChevronRight,
  Play,
} from "lucide-react";

const AboutPage = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [selectedPhone, setSelectedPhone] = useState(0);

  const features = [
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: "Assistant Conversationnel Intelligent",
      description:
        "Communication naturelle et empathique, adaptée à chaque utilisateur",
      video: "Demo conversation naturelle",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Suivi Santé & Bien-être",
      description:
        "Rappels de médicaments, rendez-vous médicaux et alertes personnalisées",
      video: "Demo suivi santé",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Réseau Familial Sécurisé",
      description: "Restez connecté avec vos proches en toute simplicité",
      video: "Demo réseau familial",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Automatisation du Quotidien",
      description:
        "Gestion intelligente des tâches administratives et domestiques",
      video: "Demo automatisation",
    },
  ];

  const phoneScreens = [
    {
      name: "Accueil",
      color: "from-indigo-500 to-purple-600",
      content: "Interface simplifiée",
    },
    {
      name: "Messages",
      color: "from-pink-500 to-rose-600",
      content: "Chat familial",
    },
    {
      name: "Santé",
      color: "from-green-500 to-emerald-600",
      content: "Suivi médical",
    },
    {
      name: "Assistant",
      color: "from-orange-500 to-amber-600",
      content: "IA conversationnelle",
    },
  ];

  const comparisonData = [
    {
      category: "IA Conversationnelles",
      helia: "✓ Interface senior-friendly",
      others: "× Complexe",
    },
    {
      category: "Chatbots classiques",
      helia: "✓ Contexte émotionnel",
      others: "× Réponses robotiques",
    },
    {
      category: "Apps seniors",
      helia: "✓ Solution tout-en-un",
      others: "× Fonctions limitées",
    },
    {
      category: "Solutions mobilité réduite",
      helia: "✓ Accessibilité universelle",
      others: "× Public spécifique",
    },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* HERO STORYTELLING - Technique de "Hero's Journey" */}
      <section className="relative overflow-hidden bg-white pt-20 pb-24 lg:pt-32 lg:pb-40">
        {/* Supprimez cette ligne qui assombrissait tout */}
        {/* <div className="absolute inset-0 bg-black/40 z-0"></div> */}

        {/* Animated background elements - Plus visibles maintenant */}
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

          {/* Stats émotionnels - Technique de "Social Proof" */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="bg-gradient-to-br from-helia-coral/10 to-helia-pink/10 backdrop-blur-md rounded-2xl p-6 border border-helia-coral/20 hover:border-helia-coral/40 transition-all">
              <div className="text-4xl font-bold text-helia-coral mb-2">
                2.5M+
              </div>
              <div className="text-gray-700">Seniors isolés en France</div>
            </div>
            <div className="bg-gradient-to-br from-helia-orange/10 to-helia-coral/10 backdrop-blur-md rounded-2xl p-6 border border-helia-orange/20 hover:border-helia-orange/40 transition-all">
              <div className="text-4xl font-bold text-helia-orange mb-2">
                67%
              </div>
              <div className="text-gray-700">
                Se sentent exclus du numérique
              </div>
            </div>
            <div className="bg-gradient-to-br from-helia-magenta/10 to-helia-purple/10 backdrop-blur-md rounded-2xl p-6 border border-helia-magenta/20 hover:border-helia-magenta/40 transition-all">
              <div className="text-4xl font-bold text-helia-magenta mb-2">
                1 solution
              </div>
              <div className="text-gray-700">Pour toute la famille</div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer"
          onClick={() =>
            window.scrollTo({
              top: window.innerHeight,
              behavior: "smooth",
            })
          }
        >
          <ChevronRight className="w-8 h-8 text-helia-coral transform rotate-90" />
        </div>
      </section>

      {/* STORYTELLING SECTION - Technique de "Problem-Agitate-Solution" */}
      <section className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Le Problème (avec émotion) */}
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

            {/* Right: Image émotionnelle placeholder */}
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-helia-coral/20 to-helia-purple/20 flex items-center justify-center">
                <div className="text-center p-8">
                  <img
                    src="../public/seniorEnFamille.png"
                    alt="photoSenior"
                    className="w-90 h-90 object-cover rounded-xl shadow-lg"
                  />
                </div>
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-helia-orange/30 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* QU'EST-CE QU'HÉLIA - Technique de "Unique Value Proposition" */}
      <section className="py-32 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <span className="text-helia-purple font-bold text-sm uppercase tracking-wide mb-4 block">
              La Solution
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
              Hélia : Votre Assistant de Vie Numérique
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Plus qu'une application, Hélia est le pont entre les générations,
              l'autonomie retrouvée, et la sérénité au quotidien.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-helia-coral">
              <div className="w-16 h-16 bg-helia-coral/20 rounded-2xl flex items-center justify-center mb-6">
                <Brain className="w-8 h-8 text-helia-coral" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Intelligence Empathique
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Une IA qui comprend le contexte émotionnel et s'adapte à chaque
                utilisateur
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-helia-purple">
              <div className="w-16 h-16 bg-helia-purple/20 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-helia-purple" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Sécurité Totale
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Données chiffrées, conformité RGPD, réseau familial privé et
                sécurisé
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-helia-orange">
              <div className="w-16 h-16 bg-helia-orange/20 rounded-2xl flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-helia-orange" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Multi-générationnel
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Une plateforme pour toute la famille, des grands-parents aux
                petits-enfants
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-helia-magenta">
              <div className="w-16 h-16 bg-helia-magenta/20 rounded-2xl flex items-center justify-center mb-6">
                <Zap className="w-8 h-8 text-helia-magenta" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Solution Tout-en-Un
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Communication, santé, administratif, maison connectée : tout
                dans une seule app
              </p>
            </div>
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-helia-purple/10 rounded-full blur-3xl"></div>
      </section>

      {/* TABLEAU COMPARATIF - Technique de "Competitive Advantage" */}
      <section className="py-32 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-helia-purple font-bold text-sm uppercase tracking-wide mb-4 block">
              Pourquoi Hélia
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
              Une solution <span className="text-helia-coral">globale</span>,
              pas une demi-mesure
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Là où les autres se spécialisent, Hélia unifie. Découvrez ce qui
              nous rend uniques.
            </p>
          </div>

          <div className="relative">
            <div className="aspect-rectangle rounded-3xl bg-gradient-to-br from-helia-coral/20 to-helia-purple/20 flex items-center justify-center">
              <div className="text-center p-8">
                <img
                  src="../public/comparatifHelia.png"
                  alt="photoSenior"
                  className="w-150 h-90 object-cover rounded-xl shadow-lg"
                />
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-gray-600 mb-6">
              <strong className="text-helia-purple">Résultat :</strong> Au lieu
              de jongler entre 4-5 applications différentes, vos proches n'en
              utilisent qu'une seule, parfaitement adaptée à leurs besoins.
            </p>
          </div>
        </div>
      </section>

      {/* FONCTIONNALITÉS INTERACTIVES - Technique de "Show, Don't Tell" */}
      <section className="py-32 bg-gradient-to-br from-helia-purple to-helia-magenta relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <span className="text-helia-orange font-bold text-sm uppercase tracking-wide mb-4 block">
              En Action
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
              Découvrez Hélia en Situations Réelles
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Cliquez sur chaque fonctionnalité pour voir comment Hélia
              transforme le quotidien
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left: Feature selector */}
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  onClick={() => setActiveFeature(index)}
                  className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                    activeFeature === index
                      ? "bg-white text-gray-900 shadow-2xl scale-105"
                      : "bg-white/10 backdrop-blur-sm text-white hover:bg-white/20"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex-shrink-0 ${
                        activeFeature === index
                          ? "text-helia-coral"
                          : "text-white"
                      }`}
                    >
                      {feature.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2">
                        {feature.title}
                      </h3>
                      <p
                        className={`${
                          activeFeature === index
                            ? "text-gray-600"
                            : "text-white/80"
                        }`}
                      >
                        {feature.description}
                      </p>
                    </div>
                    <ChevronRight
                      className={`flex-shrink-0 transition-transform ${
                        activeFeature === index ? "rotate-90" : ""
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Video/Demo placeholder */}
            <div className="relative">
              <div className="aspect-video bg-gray-900 rounded-3xl overflow-hidden shadow-2xl">
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-helia-coral rounded-full flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform cursor-pointer">
                      <Play className="w-10 h-10 text-white ml-1" />
                    </div>
                    <p className="text-white font-semibold text-lg">
                      {features[activeFeature].video}
                    </p>
                    <p className="text-gray-400 text-sm mt-2">
                      [Vidéo de démonstration {activeFeature + 1}]
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating stats */}
              <div className="absolute -bottom-8 left-8 right-8 bg-white rounded-2xl shadow-2xl p-6 border-t-4 border-helia-coral">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-helia-purple">
                      98%
                    </div>
                    <div className="text-xs text-gray-600">Satisfaction</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-helia-coral">
                      -60%
                    </div>
                    <div className="text-xs text-gray-600">Appels d'aide</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-helia-orange">
                      3min
                    </div>
                    <div className="text-xs text-gray-600">Installation</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-helia-coral/30 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-helia-orange/30 rounded-full blur-3xl opacity-50"></div>
      </section>

      {/* INTERFACE INTERACTIVE - Technique de "Product Visualization" */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="text-helia-purple font-bold text-sm uppercase tracking-wide mb-4 block">
              Design & Ergonomie
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
              Une Interface Pensée pour{" "}
              <span className="text-helia-coral">Tous</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Cliquez sur les écrans pour explorer l'interface Hélia - Simple,
              belle, accessible
            </p>
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
            {/* Navigation tabs */}
            <div className="flex lg:flex-col gap-4 order-2 lg:order-1">
              {phoneScreens.map((screen, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedPhone(index)}
                  className={`px-6 py-4 rounded-2xl font-semibold transition-all duration-300 ${
                    selectedPhone === index
                      ? "bg-gradient-to-r from-helia-coral to-helia-pink text-white shadow-xl scale-105"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {screen.name}
                </button>
              ))}
            </div>

            {/* Phone mockup */}
            <div className="relative order-1 lg:order-2">
              <div className="w-80 h-[600px] bg-gray-900 rounded-[3rem] shadow-2xl p-3 relative">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-7 bg-gray-900 rounded-b-3xl z-10"></div>

                {/* Screen */}
                <div
                  className={`w-full h-full bg-gradient-to-br ${phoneScreens[selectedPhone].color} rounded-[2.5rem] overflow-hidden relative transition-all duration-500`}
                >
                  <div className="absolute inset-0 flex items-center justify-center text-white p-8">
                    <div className="text-center">
                      <Smartphone className="w-20 h-20 mx-auto mb-6 opacity-80" />
                      <h3 className="text-2xl font-bold mb-4">
                        {phoneScreens[selectedPhone].name}
                      </h3>
                      <p className="text-lg opacity-90">
                        {phoneScreens[selectedPhone].content}
                      </p>
                      <div className="mt-8 text-sm opacity-75">
                        [Capture d'écran de l'interface{" "}
                        {phoneScreens[selectedPhone].name}]
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating UI elements */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 animate-float">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-semibold text-gray-700">
                    En ligne
                  </span>
                </div>
              </div>
            </div>

            {/* Features list */}
            <div className="space-y-6 order-3">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-helia-coral/20 flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-helia-coral" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">
                    Contraste Optimisé
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Textes larges, couleurs adaptées aux déficiences visuelles
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-helia-purple/20 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6 text-helia-purple" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">
                    Navigation Intuitive
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Gros boutons, menus simplifiés, pas de confusion
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-helia-orange/20 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-helia-orange" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">
                    Commande Vocale
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Interagissez sans toucher l'écran, en langage naturel
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL - Technique de "Urgency & FOMO" */}
      <section className="py-32 bg-gradient-to-br from-gray-900 via-helia-purple to-helia-magenta relative overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Animated particles */}
        <div className="absolute top-20 left-20 w-64 h-64 bg-helia-coral/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-helia-orange/30 rounded-full blur-3xl animate-pulse delay-1000"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8 leading-tight">
            Rejoignez la Révolution
            <span className="block mt-4 bg-clip-text text-transparent bg-gradient-to-r from-helia-coral to-helia-orange">
              de l'Autonomie Numérique
            </span>
          </h2>

          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
            Offrez à vos proches (et à vous-même) la technologie qu'ils
            méritent. Simple, humaine, et puissante.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-12">
            <button className="px-10 py-5 bg-white text-helia-purple rounded-2xl font-bold text-lg hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-helia-coral/50 flex items-center justify-center gap-3">
              Démarrer gratuitement
              <ArrowRight className="w-6 h-6" />
            </button>
            <button className="px-10 py-5 bg-transparent border-2 border-white text-white rounded-2xl font-bold text-lg hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-3">
              <Video className="w-6 h-6" />
              Voir la démo complète
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-white/80 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                <span className="text-white text-xs font-bold">✓</span>
              </div>
              <span>30 jours d'essai gratuit</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                <span className="text-white text-xs font-bold">✓</span>
              </div>
              <span>Sans engagement</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                <span className="text-white text-xs font-bold">✓</span>
              </div>
              <span>Support 7j/7</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                <span className="text-white text-xs font-bold">✓</span>
              </div>
              <span>Installation en 3 minutes</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
