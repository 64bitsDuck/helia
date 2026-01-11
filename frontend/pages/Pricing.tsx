import React, { useEffect, useState } from "react";
import { MOCK_PLANS } from '../constants';
import { planService } from "../services/plan.service";
import { Plan } from "../types";
import { Construction } from 'lucide-react';

// Helper to enrich API plans with features (since DB does not store them yet)
const enrichPlanWithFeatures = (plan: Plan): Plan => {
  // Try to find a matching mock plan by name to get features
  const mockMatch = MOCK_PLANS.find(m => 
    m.name.toLowerCase().includes(plan.name.toLowerCase()) || 
    plan.name.toLowerCase().includes(m.name.toLowerCase())
  );
  
  if (mockMatch) {
    return { ...plan, features: mockMatch.features };
  }
  
  // Default features if no match
  return {
    ...plan,
    features: [
      'Accès complet à la plateforme',
      'Support client standard',
      'Mises à jour incluses'
    ]
  };
};

// Helper to translate/format intervals from API
const formatInterval = (interval: string) => {
    // If it already contains a slash or space, assume it's pre-formatted
    if (interval.includes('/') || interval.includes(' ')) return interval;
    
    const map: Record<string, string> = {
      'day': '/ jour',
      'week': '/ semaine',
      'month': '/ mois',
      'year': '/ an',
    };
    return map[interval] || `/${interval}`;
};

export const Pricing: React.FC = () => {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const apiPlans = await planService.getAllPlans();
        
        if (apiPlans.length > 0) {
          const enrichedPlans = apiPlans.map(enrichPlanWithFeatures);
          setPlans(enrichedPlans);
        } else {
          // Fallback to MOCK_PLANS if API returns empty
          setPlans(MOCK_PLANS);
        }
      } catch (error) {
        console.error("Failed to load plans", error);
        setPlans(MOCK_PLANS); // Fallback
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-50">
        <div className="animate-spin text-helia-purple">
            <Construction size={40} />
        </div>
      </div>
    );
  }

  return (
        <div className="flex flex-col w-full bg-gradient-to-br from-indigo-50 via-white to-orange-50">
            {/* Title section */}
            <section className="text-center mt-10">
                <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-8 leading-relaxed"> 
                    Nos Tarifs
                </h1>
            </section>

            {/* Price cards */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4 pb-20 max-w-7xl mx-auto mt-10">
                {plans.map((plan, index) => {
                    const isInstitution = plan.name.toLowerCase().includes('institutionnelle') || plan.id === 'plan_collectivites';
                    const isPopular = plan.name.toLowerCase().includes('famille');

                    return (
                    <div
                        key={plan.id}
                        className={`flex flex-col bg-white rounded-2xl shadow-lg p-6 relative ${
                            isPopular ? 'ring-2  ring-[#6A0D83] md:scale-105' : ''
                        }`}
                    >
                        {isPopular && (
                            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-[#6A0D83] text-white px-4 py-1 rounded-full text-sm font-semibold">
                                Populaire
                            </div>
                        )}
                        
                        <div className="text-center mb-4">
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{plan.name}</h3>
                            <div className="flex items-end justify-center">
                                <span className="text-4xl font-bold text-gray-900">
                                    {isInstitution 
                                      ? "Sur devis" 
                                      : `${(plan.priceCents / 100).toFixed(2).replace('.00', '')}€`
                                    }
                                </span>
                                {!isInstitution && (
                                    <span className="text-gray-600 ml-1 mb-1 text-sm">
                                        {formatInterval(plan.interval)}
                                    </span>
                                )}
                            </div>
                        </div>

                        <ul className="space-y-2 mb-6 flex-grow">
                            {plan.features.map((feature, idx) => (
                                <li key={idx} className="flex items-start">
                                    <svg className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-sm text-gray-700 leading-snug">{feature}</span>
                                </li>
                            ))}
                        </ul>

                        <button className={`w-full py-2.5 px-4 rounded-lg font-semibold text-sm transition-colors ${
                             isPopular
                                ? ' bg-[#6A0D83] text-white hover:bg-[#8B0D90]' 
                                : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                        }`}>
                            {isInstitution ? 'Nous contacter' : 'Choisir ce plan'}
                        </button>
                    </div>
                )})}
            </section>

            
            {/* Detailed Plans Section */}
            <section className="bg-white py-16 px-4">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-center text-gray-900 mb-12">
                        Vous ne savez pas quoi choisir ?
                    </h2>

                    <div className="space-y-10">
                        {/* Plan Famille */}
                        <div className="bg-gradient-to-br from-[#CE4993]/10 to-[#CE4993]/5 rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow border border-[#CE4993]/20">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                                <span className="w-2 h-8 bg-[#CE4993] rounded-full mr-3"></span>
                                Plan Famille
                            </h3>
                            <p className="text-gray-700 leading-relaxed">
                                Le forfait Plan Famille est idéal pour toutes les familles souhaitant accompagner leurs proches au quotidien. Grâce à l'accès complet à l'assistant IA HELIA, vous pouvez scanner l'écran en temps réel, personnaliser vos préférences et bénéficier d'un support illimité. Ce plan vous permet de profiter de toutes les fonctionnalités essentielles pour simplifier la vie numérique de vos proches et rester connecté de manière intuitive. La durée d'essai Freemium de 4 semaines est parfaite pour découvrir l'ensemble des outils avant de vous engager.
                            </p>
                        </div>

                        {/* Offre Professionnelle */}
                        <div className="bg-gradient-to-br from-[#FB9062]/10 to-[#FB9062]/5 rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow border border-[#FB9062]/20">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                                <span className="w-2 h-8 bg-[#FB9062] rounded-full mr-3"></span>
                                Offre Professionnelle
                            </h3>
                            <p className="text-gray-700 leading-relaxed">
                                L'Offre Professionnelle est spécialement conçue pour les établissements de soins, tels que les EHPAD et les structures médicales. Chaque résident bénéficie d'un accès sécurisé et personnalisé, tandis que le personnel peut gérer facilement les comptes via un tableau de bord intuitif. La formation du personnel est incluse, et l'assistance technique prioritaire garantit une utilisation fluide et sans souci. Le prix indiqué correspond à un résident, et le tarif devient dégressif selon le nombre total de résidents, ce qui rend cette solution particulièrement avantageuse pour les structures de grande taille.
                            </p>
                        </div>

                        {/* Offre Institutionnelle */}
                        <div className="bg-gradient-to-br from-[#EEAF61]/10 to-[#EEAF61]/5 rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow border border-[#EEAF61]/20">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                                <span className="w-2 h-8 bg-[#EEAF61] rounded-full mr-3"></span>
                                Offre Institutionnelle
                            </h3>
                            <p className="text-gray-700 leading-relaxed">
                                Le forfait Offre Institutionnelle s'adresse aux collectivités locales qui souhaitent intégrer HELIA sur leurs sites web municipaux. Ce plan inclut des widgets personnalisés, une API dédiée et un accompagnement sur-mesure selon la taille et les besoins de la commune. C'est la solution idéale pour améliorer l'accessibilité numérique et proposer une expérience interactive aux citoyens, tout en bénéficiant d'un support complet et d'une licence annuelle adaptée.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="text-center px-4 bg-helia-purple text-white">
                <h3 className=" mt-20 text-4xl md:text-5xl font-serif font-bold  mb-6 leading-relaxed">
                    Vous hésitez encore ?
                </h3>

                <p className="text-lg text-helia-orange max-w-3xl mx-auto mb-10 leading-relaxed">
                    Appelez-nous ou écrivez-nous dès maintenant, notre équipe se fera un plaisir
                    de vous accompagner et de répondre à toutes vos questions.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4 mb-20">
                    <a
                    href="tel:+33123456789"
                    className="bg-[#CE4993] text-white px-10 py-3 rounded-lg font-semibold text-sm hover:bg-[#8B0D90] transition-colors shadow-md"
                    >
                    Nous appeler
                    </a>

                    <a
                    href="mailto:contact@helia.com"
                    className="bg-white text-[#6A0D83] border border-[#6A0D83] px-10 py-3 rounded-lg font-semibold text-sm hover:bg-[#CE4993] hover:text-white transition-colors shadow-md"
                    >
                    Nous écrire
                    </a>
                </div>
            </section>
        
        </div>
    );
};