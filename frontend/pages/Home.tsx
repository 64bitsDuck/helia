import React from 'react';
import { ArrowRight, ShieldCheck, Heart, Smile } from 'lucide-react';
import { Button } from '../components/Button';
import { TESTIMONIALS } from '../constants';
import { useNavigate } from 'react-router-dom';

export const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col w-full">
      {/* --- HERO SECTION --- */}
      <section className="relative overflow-hidden bg-white pt-20 pb-24 lg:pt-32 lg:pb-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block py-1 px-3 rounded-full bg-gradient-to-r from-helia-coral/20 to-helia-pink/20 text-helia-pink font-semibold text-sm mb-6 animate-pulse">
              Nouveau : Découvrez l'application tablette
            </span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-8 leading-relaxed">
              <span className="block mb-4">Connecter les générations,</span>
              <span className="block bg-clip-text text-transparent bg-gradient-to-r from-helia-coral to-helia-magenta pb-1">
                simplifier le quotidien.
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              Hélia est la plateforme sécurisée qui rapproche les familles et
              les seniors. Partagez des moments, gérez l'administratif et
              veillez sur vos proches, simplement.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button onClick={() => navigate('/pricing')} size="lg" variant="primary">
                Découvrir nos offres <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="secondary">
                Voir la démo
              </Button>
            </div>
          </div>
        </div>

        {/* Decorative Blobs - Plus vibrants et animés */}
        <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-helia-coral/40 to-helia-pink/40 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-[500px] h-[500px] bg-gradient-to-br from-helia-orange/40 to-helia-coral/40 rounded-full blur-3xl opacity-70 animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/4 w-64 h-64 bg-helia-magenta/30 rounded-full blur-3xl opacity-60 animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </section>

      {/* --- VALUE PROPOSITION --- */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 group border border-transparent hover:border-helia-coral/20">
              <div className="w-16 h-16 mx-auto bg-helia-orange/20 rounded-2xl flex items-center justify-center mb-6 text-helia-purple group-hover:scale-110 transition-transform">
                <Heart size={32} className="fill-current" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Lien Social Renforcé
              </h3>
              <p className="text-gray-600">
                Une messagerie simplifiée et des appels vidéo en un clic pour ne
                jamais perdre le contact.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 group border border-transparent hover:border-helia-magenta/20">
              <div className="w-16 h-16 mx-auto bg-helia-magenta/20 rounded-2xl flex items-center justify-center mb-6 text-helia-magenta group-hover:scale-110 transition-transform">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Sécurité & Sérénité
              </h3>
              <p className="text-gray-600">
                Données chiffrées, réseau privé familial et alertes
                intelligentes en cas de besoin.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 group border border-transparent hover:border-helia-purple/20">
              <div className="w-16 h-16 mx-auto bg-helia-purple/20 rounded-2xl flex items-center justify-center mb-6 text-helia-purple group-hover:scale-110 transition-transform">
                <Smile size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Accessibilité Totale
              </h3>
              <p className="text-gray-600">
                Interfaces conçues pour les seniors, contrastes adaptés et
                ergonomie simplifiée.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- TESTIMONIALS --- */}
      <section className="py-24 bg-helia-purple text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Ils nous font confiance
            </h2>
            <p className="text-helia-orange text-lg">
              Découvrez comment Hélia change des vies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:bg-white/20 transition-all duration-300"
              >
                <div className="flex items-center mb-6">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-12 h-12 rounded-full border-2 border-helia-coral mr-4"
                  />
                  <div>
                    <h4 className="font-bold text-white">{t.name}</h4>
                    <p className="text-sm text-gray-300">{t.role}</p>
                  </div>
                </div>
                <p className="italic text-gray-200 leading-relaxed">
                  "{t.content}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-helia-coral to-helia-pink rounded-3xl p-12 md:p-20 shadow-2xl relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
                Prêt à rapprocher votre famille ?
              </h2>
              <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                Essai gratuit de 30 jours. Sans engagement. Configuration en 5
                minutes.
              </p>
              <Button
                size="lg"
                className="bg-white text-helia-pink hover:bg-gray-100"
              >
                Commencer maintenant
              </Button>
            </div>

            {/* Circles */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/20 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-60 h-60 bg-white/20 rounded-full blur-2xl"></div>
          </div>
        </div>
      </section>
    </div>
  );
};
