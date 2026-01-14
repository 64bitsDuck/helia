import React from 'react';
import { ArrowLeft, Scale, ShieldCheck, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';

export const MentionsLegales: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto">
        
        {/* Bouton retour */}
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 hover:text-helia-purple mb-6 transition-colors font-medium"
        >
          <ArrowLeft size={20} className="mr-2" />
          Retour
        </button>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border-t-4 border-helia-purple">
          
          {/* En-tête avec un ton pro */}
          <div className="p-8 sm:p-12 border-b border-gray-100 text-center bg-gray-50/50">
            <div className="w-16 h-16 bg-helia-purple/10 rounded-full flex items-center justify-center mx-auto mb-6 text-helia-purple">
              <Scale size={32} />
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 mb-2">
              Mentions Légales
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              La transparence est au cœur de la mission d'Helia. Retrouvez ici les informations légales concernant notre structure et nos services.
            </p>
          </div>

          {/* Contenu principal */}
          <div className="p-8 sm:p-12 space-y-12 text-gray-700">
            
            {/* Section 1 : L'Entreprise (Fictive mais réaliste) */}
            <section>
              <div className="flex items-center mb-6">
                <FileText className="text-helia-purple mr-3" size={24} />
                <h2 className="text-2xl font-serif font-bold text-gray-900">
                  1. Édition du site
                </h2>
              </div>
              
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <p className="mb-4">
                  Le site <strong>helia.fr</strong> est édité par la société <strong>HELIA SAS</strong>, société par actions simplifiée au capital de 15 000 €.
                </p>
                <ul className="space-y-3 text-sm sm:text-base">
                  <li className="flex flex-col sm:flex-row sm:items-center">
                    <span className="font-bold w-48 text-gray-900">Siège social :</span>
                    <span>2000 Route des Lucioles, 06903 Biot, France</span>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:items-center">
                    <span className="font-bold w-48 text-gray-900">RCS :</span>
                    <span>Antibes B 890 123 456</span>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:items-center">
                    <span className="font-bold w-48 text-gray-900">N° TVA Intracommunautaire :</span>
                    <span>FR 32 890123456</span>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:items-center">
                    <span className="font-bold w-48 text-gray-900">Contact :</span>
                    <a href="mailto:contact@helia.fr" className="text-helia-purple hover:underline font-medium">contact@helia.fr</a>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:items-center">
                    <span className="font-bold w-48 text-gray-900">Directeur de la publication :</span>
                    <span>La Direction Générale d'Helia</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 2 : Hébergement */}
            <section>
              <div className="flex items-center mb-6">
                <ShieldCheck className="text-helia-purple mr-3" size={24} />
                <h2 className="text-2xl font-serif font-bold text-gray-900">
                  2. Hébergement sécurisé
                </h2>
              </div>
              <p className="mb-4 text-justify">
                Afin de garantir la sécurité et la disponibilité du service pour nos utilisateurs, les données du site Helia sont hébergées sur des serveurs sécurisés situés en Europe, conformes aux normes RGPD.
              </p>
              <div className="bg-gray-50 rounded-lg p-5 text-sm border-l-4 border-helia-purple">
                <p><strong>Hébergeur :</strong> IUT Nice Côte d'Azur</p>
                <p><strong>Adresse :</strong> 2000 Route des Lucioles, 06903 Biot, France</p>
                <p><strong>Extension de données :</strong> Serveurs AWS situés à Paris (France).</p>
              </div>
            </section>

            {/* Section 3 : Propriété Intellectuelle */}
            <section>
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">
                3. Propriété intellectuelle
              </h2>
              <div className="space-y-4 text-justify leading-relaxed">
                <p>
                  La marque <strong>Helia™</strong>, le logo, ainsi que le concept de "Compagnon numérique pour le maintien du lien social" sont des œuvres protégées.
                </p>
                <p>
                  L'ensemble des éléments graphiques, images, textes, séquences animées sonores ou non, logos, marques, noms de produits, représentés sur ce site sont protégés par les lois concernant la Propriété Intellectuelle et sont, selon les cas, propriété de la société HELIA ou propriété de tiers ayant autorisé HELIA à les représenter.
                </p>
                <p className="text-sm text-gray-500 italic">
                  Toute reproduction, distribution, modification, adaptation, retransmission ou publication, même partielle, de ces différents éléments est strictement interdite sans l'accord exprès par écrit de la société HELIA.
                </p>
              </div>
            </section>

             {/* Section 4 : Accessibilité (Important pour votre cible !) */}
             <section>
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">
                4. Accessibilité numérique
              </h2>
              <p className="text-justify">
                Helia s'engage à rendre son site internet, son intranet, son extranet et ses progiciels accessibles conformément à l'article 47 de la loi n°2005-102 du 11 février 2005. Le site est conçu pour être compatible avec les technologies d'assistance (lecteurs d'écran, loupes) afin de garantir une expérience optimale pour nos utilisateurs séniors ou en situation de handicap.
              </p>
            </section>

            {/* Section 5 : RGPD succinct */}
            <section>
              <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">
                5. Protection des données
              </h2>
              <p className="mb-4">
                La confidentialité des données de nos aînés et de leurs familles est notre priorité absolue.
              </p>
              <p>
                Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d'un droit d'accès, de rectification et de suppression des données vous concernant. Pour en savoir plus sur la gestion de vos données et vos droits, veuillez consulter notre <a href="/privacy" className="text-helia-purple font-bold hover:underline">Politique de Confidentialité</a>.
              </p>
            </section>

            {/* Pied de page de la carte */}
            <div className="pt-8 mt-8 border-t border-gray-100 flex justify-center">
               <Button onClick={() => navigate('/')}>
                  Retour à l'accueil
               </Button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default MentionsLegales; // Ajouté au cas où