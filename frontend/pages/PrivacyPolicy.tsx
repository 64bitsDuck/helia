import React from "react";
import { Button } from "../components/Button";

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      {/* --- HERO SECTION --- */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-helia-orange/20 pt-20 pb-16 lg:pt-32 lg:pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-8 leading-relaxed">
             Politique  <span className="block bg-clip-text text-transparent bg-gradient-to-r from-helia-coral to-helia-magenta pb-1">de confidentialité</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto">
            Protéger vos données, notre priorité. Découvrez comment Hélia s'engage à garantir la confidentialité et la sécurité de vos informations personnelles.
          </p>
        </div>
        <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-helia-orange/30 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-[350px] h-[350px] bg-helia-purple/20 rounded-full blur-3xl opacity-50"></div>
      </section>

      {/* --- CONTENT SECTIONS --- */}
      <section className="py-16 bg-white">
         <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-12">
          <div className="flex-1 space-y-12 max-w-2xl w-full text-left">
            <div>
              <h2 className="text-2xl font-bold text-helia-purple mb-3">Introduction</h2>
              <p className="text-gray-700">Chez Hélia, la confidentialité de vos données est essentielle. Nous nous engageons à respecter votre vie privée et à protéger vos informations personnelles. Cette politique explique en détail quelles données nous collectons, comment nous les utilisons, et les mesures que nous prenons pour garantir leur sécurité. Nous croyons en la transparence et souhaitons que vous compreniez parfaitement vos droits et nos engagements en matière de confidentialité.</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-helia-purple mb-3">Données collectées</h2>
              <p className="text-gray-700">Nous collectons uniquement les informations nécessaires à la bonne utilisation de la plateforme : nom, prénom, email, données de connexion, contenus partagés (messages, photos), et informations techniques liées à votre appareil ou navigateur. Nous pouvons également recueillir des informations sur votre activité sur la plateforme, telles que les pages visitées, la fréquence d’utilisation, et les interactions avec d’autres utilisateurs. Toutes ces données sont collectées dans le respect du principe de minimisation, c’est-à-dire que nous ne recueillons que ce qui est strictement nécessaire.</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-helia-purple mb-3">Utilisation des données</h2>
              <p className="text-gray-700">Vos données nous permettent de fournir et d’améliorer nos services, d’assurer la sécurité de la plateforme, de communiquer avec vous (notifications, assistance) et de respecter nos obligations légales. Nous utilisons également vos informations pour personnaliser votre expérience, analyser l’utilisation de la plateforme afin d’optimiser nos fonctionnalités, et prévenir toute activité frauduleuse ou non autorisée. Aucune donnée n’est utilisée à des fins commerciales sans votre consentement explicite.</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-helia-purple mb-3">Partage des données</h2>
              <p className="text-gray-700">Vos informations personnelles ne sont jamais partagées avec des tiers sans votre consentement, sauf en cas d’obligation légale ou de nécessité technique (hébergement sécurisé, prestataires de paiement). Lorsque nous faisons appel à des prestataires externes, nous nous assurons qu’ils respectent des normes strictes de sécurité et de confidentialité. Nous ne vendons jamais vos données à des fins publicitaires ou commerciales. En cas de transfert de données hors de l’Union européenne, nous veillons à ce que des garanties appropriées soient mises en place.</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-helia-purple mb-3">Sécurité</h2>
              <p className="text-gray-700">Nous mettons en œuvre des mesures de sécurité avancées : chiffrement des données, accès restreint, audits réguliers, afin de garantir la protection de vos informations. Nos équipes sont formées à la gestion sécurisée des données et nous réalisons des tests de sécurité pour anticiper toute faille potentielle. En cas d’incident, nous nous engageons à vous informer dans les meilleurs délais et à prendre toutes les mesures nécessaires pour limiter l’impact.</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-helia-purple mb-3">Vos droits</h2>
              <p className="text-gray-700">Vous pouvez à tout moment accéder à vos données, demander leur rectification ou leur suppression, limiter ou vous opposer à certains traitements. Vous disposez également du droit à la portabilité de vos données, c’est-à-dire la possibilité de recevoir vos informations dans un format structuré. Pour exercer vos droits, contactez-nous à : <a href="mailto:contact@helia.fr" className="text-helia-coral underline">contact@helia.fr</a>. Nous nous engageons à répondre à vos demandes dans les meilleurs délais et à vous accompagner dans vos démarches.</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-helia-purple mb-3">Contact</h2>
              <p className="text-gray-700">Pour toute question ou demande concernant la confidentialité, écrivez-nous à : <a href="mailto:contact@helia.fr" className="text-helia-coral underline">contact@helia.fr</a>. Notre équipe est à votre écoute pour toute préoccupation relative à la protection de vos données ou pour obtenir des informations complémentaires sur notre politique de confidentialité.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-16 bg-gradient-to-r from-helia-coral to-helia-pink">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-3xl p-10 md:p-16 shadow-2xl relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-helia-pink mb-4">Votre confiance est précieuse</h2>
              <p className="text-gray-700 mb-6">Nous nous engageons à protéger vos données et à vous offrir une expérience sécurisée sur Hélia.</p>
              <Button size="lg" className="bg-helia-pink text-white hover:bg-helia-coral" onClick={() => window.history.back()}>
                Retour
              </Button>
            </div>
            <div className="absolute top-0 right-0 -mr-10 -mt-10 w-32 h-32 bg-helia-pink/20 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 -ml-10 -mb-10 w-24 h-24 bg-helia-coral/20 rounded-full blur-2xl"></div>
          </div>
        </div>
      </section>
    </div>
  );
};
