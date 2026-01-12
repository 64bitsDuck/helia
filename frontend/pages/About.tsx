import {
  ArrowRight,
  Brain,
  Users,
  Zap,
  Shield,
  Video,
  ChevronRight
} from "lucide-react";

const AboutPage = () => {
  return (
    <div className="flex flex-col w-full">
      {/* HERO STORYTELLING - Technique de "Hero's Journey" */}
      <section className="relative overflow-hidden bg-white pt-20 pb-24 lg:pt-32 lg:pb-40">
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

          {/* Stats emotionnels - Technique de "Social Proof" */}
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

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer"
          onClick={() => {
            // Find the next section after the current hero
            const heroSection = document.querySelector(
              "section.relative.overflow-hidden.bg-white"
            );
            if (heroSection) {
              const nextSectionTop =
                heroSection.getBoundingClientRect().bottom + window.scrollY;
              window.scrollTo({
                top: nextSectionTop, // Scroll to the bottom of hero section
                behavior: "smooth",
              });
            } else {
              // Fallback
              window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
            }
          }}
        >
          <ChevronRight className="w-8 h-8 text-helia-coral transform rotate-90" />
        </div>
      </section>

      {/* STORYTELLING SECTION - Technique de "Problem-Agitate-Solution" */}
      <section className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Le Probleme (avec emotion) */}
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

            {/* Right: Image emotionnelle placeholder */}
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

      {/* QU'EST-CE QU'HELIA - Technique de "Unique Value Proposition" */}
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
        <div className="mt-12 text-center max-w-4xl mx-auto">
          <p className="text-lg text-gray-600 leading-relaxed">
            <strong className="text-helia-purple">Hélia</strong> est un compagnon numérique intelligent destiné <span className="text-helia-coral font-semibold">aux personnes agées</span>, <span className="text-helia-coral font-semibold">à mobilité réduite</span> ou simplement <span className="text-helia-coral font-semibold">anxieuses de la technologie</span>
              . Elle combine la <span className="text-helia-purple font-semibold">puissance</span> d'une IA conversationnelle et la <span className="text-helia-purple font-semibold">simplicité</span> d'un assistant vocal <span className="text-helia-purple font-semibold">mais va bien plus loin</span> car elle crée: 
          </p>
          <ul className="list-disc list-inside text-gray-600 mt-4 space-y-2 text-lg leading-relaxed">
            <li>Un canal d’interaction totalement nouveau : multimodal + adaptatif</li>
            <li>Un assistant émotionnel, pas seulement technique</li>
            <li>Un accompagnant de vie numérique</li>
            <li>Une technologie réellement inclusive</li>
            <li>Un système d’aide autonome</li>
            <li>Une interface unique qui remplace 6-8 solutions existantes</li>
          </ul>
          <p className="text-gray-600 mt-6 text-lg leading-relaxed">
              Chaque jour avec Hélia devient plus simple, plus sûr et plus humain. Elle n’est pas juste un outil : c’est <span className="text-helia-coral font-semibold">un partenaire de vie</span>, toujours présent pour rapprocher les familles et libérer les esprits des complexités du numérique.
          </p>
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
      
      {/* TEAM SECTION - Technique de "Human Proof & Credibility" */}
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
            <div className="bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 text-center">
              <img
                src="/team/anastasiia.png"
                alt="Nom Dev 1"
                className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
              />
              <h3 className="text-xl font-bold text-gray-900">Anastasiia</h3>
              <p className="text-gray-600 mt-2">Développeuse web</p>
              <p className="text-gray-600 mt-2">Diagramme UML</p>
              <p className="text-gray-600 mt-2"><strong className="text-helia-purple">Spécialisation :UX/UI, Front-End</strong></p>
            </div>

            {/* Wylan */}
            <div className="bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 text-center">
              <img
                src="/team/wylan.png"
                alt="Nom Dev 2"
                className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
              />
              <h3 className="text-xl font-bold text-gray-900">Wylan</h3>
              <p className="text-gray-600 mt-2">Business Developer</p>
              <p className="text-gray-600 mt-2"><strong className="text-helia-purple">Spécialisation : Business Model</strong></p>
            </div>

            {/* Kaia */}
            <div className="bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 text-center">
              <img
                src="/team/kaia.png"
                alt="Nom Dev 3"
                className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
              />
              <h3 className="text-xl font-bold text-gray-900">Kaïa</h3>
              <p className="text-gray-600 mt-2">Adjointe au chef de projet</p>
              <p className="text-gray-600 mt-2">UX/UI Designer & Diagramme UML</p>
              <p className="text-gray-600 mt-2"><strong className="text-helia-purple">Spécialisation : Web Design</strong></p>
            </div>

            {/* Pierre */}
            <div className="bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 text-center">
              <img
                src="/team/pierre.png"
                alt="Nom Dev 4"
                className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
              />
              <h3 className="text-xl font-bold text-gray-900">Pierre</h3>
              <p className="text-gray-600 mt-2">Chef de Projet & UX/UI Designer</p>
              <p className="text-gray-600 mt-2"><strong className="text-helia-purple">Spécialisation : Design de l’application / Business model</strong></p>
            </div>

            {/* Florian */}
            <div className="bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 text-center">
              <img
                src="/team/florian.png"
                alt="Nom Dev 5"
                className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
              />
              <h3 className="text-xl font-bold text-gray-900">Florian</h3>
              <p className="text-gray-600 mt-2">Développeur Web</p>
              <p className="text-gray-600 mt-2"><strong className="text-helia-purple">Spécialisation : Intégration & support technique</strong></p>
            </div>

            {/* Clement */}
            <div className="bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 text-center">
              <img
                src="/team/clement.png"
                alt="Nom Dev 6"
                className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
              />
              <h3 className="text-xl font-bold text-gray-900">Clément</h3>
              <p className="text-gray-600 mt-2">Responsable Communication</p>
              <p className="text-gray-600 mt-2"><strong className="text-helia-purple">Spécialisation : Image & diffusion</strong></p>
            </div>
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-helia-coral/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-helia-orange/20 rounded-full blur-3xl animate-pulse delay-500"></div>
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
