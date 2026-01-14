import React, { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import { MOCK_PLANS } from '../constants';
import { planService } from "../services/plan.service";
import { subscriptionService } from "../services/subscription.service";
import { useAuth } from "../context/AuthContext";
import { Plan, Subscription } from "../types";
import { Loader2, Plus, Minus, AlertCircle } from 'lucide-react';

// Helper to enrich API plans with features
const enrichPlanWithFeatures = (plan: Plan): Plan => {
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
    // Clean up if it already has slash
    const cleanInterval = interval.replace(/^\/\s*/, '').trim();

    const map: Record<string, string> = {
      'day': 'jour',
      'week': 'semaine',
      'month': 'mois',
      'year': 'an',
    };
    return map[cleanInterval] || cleanInterval;
};

// FAQ Data Content
const FAQ_ITEMS = [
    {
      question: "Est-ce que je suis engagé sur la durée ?",
      answer: "Non, la liberté est essentielle chez Hélia. Nos offres grand public (Free et Famille) sont sans engagement. Vous pouvez mettre en pause ou résilier votre abonnement à tout moment depuis votre espace client, sans frais cachés. Seules les offres Institutionnelles peuvent faire l'objet d'un contrat annuel spécifique."
    },
    {
      question: "Comment fonctionne la période d'essai gratuite ?",
      answer: "L'offre 'Familiale' propose un essai vous permettant de tester l'intégralité des fonctionnalités Hélia pendant 4 semaines (30 jours). Aucune carte bancaire n'est requise à l'inscription. À la fin de cette période, vous pourrez choisir de poursuivre l'offre Famille pour conserver toutes les fonctionnalités, ou rester sur une version limitée gratuite."
    },
    {
      question: "Mon parent n'est pas à l'aise avec la technologie, est-ce adapté ?",
      answer: "Absolument. Hélia a été co-conçu avec des ergonomes spécialisés en gérontologie. L'interface pour le senior est épurée au maximum : pas de menus complexes, boutons larges, contrastes élevés. De plus, vous pouvez gérer son compte à distance (ajout de contacts, réglages) pour qu'il n'ait rien à faire techniquement."
    },
    {
      question: "Quel matériel (tablette, téléphone) faut-il posséder ?",
      answer: "Hélia est une application universelle. Elle fonctionne sur n'importe quelle tablette (iPad, Android), smartphone ou ordinateur récent. Vous n'avez pas besoin d'acheter une tablette propriétaire coûteuse. Nous recommandons simplement une tablette avec un écran de 10 pouces pour un confort visuel optimal pour le senior."
    },
    {
      question: "Mes données et photos sont-elles privées (RGPD) ?",
      answer: "La confidentialité est notre priorité absolue. Vos échanges, photos et données personnelles sont chiffrés et stockés sur des serveurs sécurisés situés en France. Nous sommes en conformité totale avec le RGPD. Contrairement à de nombreux réseaux sociaux gratuits, nous ne vendons aucune de vos données à des tiers publicitaires."
    },
    {
      question: "Je représente un EHPAD ou une mairie, avez-vous des offres spécifiques ?",
      answer: "Oui, nous proposons des offres B2B dédiées. Pour les EHPAD, nous offrons un tableau de bord de gestion de flotte et une tarification dégressive par résident. Pour les collectivités, nous proposons des modules d'intégration pour les sites municipaux (CCAS). Contactez notre équipe commerciale pour un devis sur mesure."
    },
    {
      question: "Que se passe-t-il si j'ai besoin d'aide pour l'installation ?",
      answer: "Nous sommes là pour vous. Notre centre d'aide en ligne propose des tutoriels vidéo pas à pas. Pour les abonnés 'Famille', vous bénéficiez d'un support prioritaire par chat et email 7j/7. Nous pouvons même organiser une session d'accompagnement à distance pour vous aider à configurer la tablette du senior."
    }
  ];
  
export const Pricing: React.FC = () => {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [activatingFree, setActivatingFree] = useState(false);
  const [currentSubscription, setCurrentSubscription] = useState<Subscription & { plan?: any } | null>(null);
  
  const navigate = useNavigate();
  const { isAuthenticated, token } = useAuth();

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [apiPlans, subData] = await Promise.all([
            planService.getAllPlans(),
            token ? subscriptionService.getCurrentSubscription(token) : Promise.resolve(null)
        ]);
        
        if (apiPlans.length > 0) {
          const enrichedPlans = apiPlans.map(enrichPlanWithFeatures);
          setPlans(enrichedPlans);
        } else {
          // Fallback to MOCK_PLANS if API returns empty
          setPlans(MOCK_PLANS);
        }

        if (subData) {
            setCurrentSubscription(subData);
        }
      } catch (error) {
        console.error("Failed to load data", error);
        setPlans(MOCK_PLANS);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token]);

  // Determine if the current subscription is "Free"
  // We check price (0) or check if the mock ID is 1 (Standard Free Plan)
  const isCurrentPlanFree = currentSubscription?.plan?.priceCents === 0 || 
                            currentSubscription?.plan?.price === 0 || 
                            currentSubscription?.planId === 1;

  // We only block the user if they have an active subscription that is NOT free.
  const hasBlockingSubscription = currentSubscription && 
                                (currentSubscription.status === 'active' || currentSubscription.status === 'trialing') && 
                                !isCurrentPlanFree;

  const checkSubscriptionStatus = () => {
      if (hasBlockingSubscription) {
          alert("Vous avez déjà un abonnement actif. Veuillez le résilier depuis votre tableau de bord avant de changer d'offre.");
          return false;
      }
      return true;
  };

  const handleFreeSubscription = async (planId: number) => {
    if (!isAuthenticated || !token) {
        navigate('/register');
        return;
    }

    if (!checkSubscriptionStatus()) return;

    setActivatingFree(true);
    try {
        await subscriptionService.subscribe(planId, token);
        alert("Abonnement activé avec succès !");
        navigate('/dashboard');
    } catch (error: any) {
        // Handle specific backend error message
        if (error.message.includes('actif')) {
            alert("Vous avez déjà un abonnement actif.");
        } else {
            alert("Erreur lors de l'activation du plan gratuit.");
        }
    } finally {
        setActivatingFree(false);
    }
  };

  const handlePaidPlanClick = (planId: number) => {
    if (!checkSubscriptionStatus()) return;
    navigate(`/payment/${planId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-50">
        <div className="animate-spin text-helia-purple">
            <Loader2 size={48} />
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

             {/* Active Subscription Warning (Only if blocking) */}
             {hasBlockingSubscription && (
                <div className="max-w-7xl mx-auto px-4 mb-8">
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-center justify-center text-blue-700">
                        <AlertCircle className="w-5 h-5 mr-2" />
                        <span>Vous avez déjà une offre active. Rendez-vous sur votre <button onClick={() => navigate('/dashboard')} className="underline font-bold hover:text-blue-900">Tableau de bord</button> pour la gérer.</span>
                    </div>
                </div>
            )}

            {/* Price cards */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4 pb-20 max-w-7xl mx-auto">
                {plans.map((plan) => {
                    const isInstitution = plan.name.toLowerCase().includes('institutionnelle');
                    const isProfessional = plan.name.toLowerCase().includes('professionnelle');
                    const isFamily = plan.name.toLowerCase().includes('familiale');
                    const isFree = plan.priceCents === 0;

                    const isTrial = isFamily; 
                    
                    // Check if the user already has THIS specific plan
                    const isAlreadyOnThisPlan = currentSubscription?.planId === plan.id;

                    return (
                    <div
                        key={plan.id}
                        className={`flex flex-col bg-white rounded-2xl shadow-lg p-6 relative transition-transform duration-300 ${
                            isFamily ? 'ring-2  ring-[#6A0D83] md:scale-105 z-10' : 'hover:-translate-y-1'
                        }`}
                    >
                        {isFamily && (
                            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-[#6A0D83] text-white px-4 py-1 rounded-full text-sm font-semibold shadow-md whitespace-nowrap">
                                30 jours d'essai offerts
                            </div>
                        )}
                        
                        <div className="text-center mb-4 pt-2">
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{plan.name}</h3>
                            <div className="flex items-end justify-center">
                                <span className="text-4xl font-bold text-gray-900">
                                    {isInstitution || isProfessional
                                      ? (isInstitution ? "Sur devis" : `${(plan.priceCents / 100).toFixed(2).replace('.00', '')}€`)
                                      : `${(plan.priceCents / 100).toFixed(2).replace('.00', '')}€`
                                    }
                                </span>
                                {(!isInstitution && !isProfessional) && (
                                    <span className="text-gray-600 ml-1 mb-1 text-sm">
                                        / {formatInterval(plan.interval)}
                                    </span>
                                )}
                                {isProfessional && (
                                     <span className="text-gray-600 ml-1 mb-1 text-sm">
                                        / résident
                                    </span>
                                )}
                            </div>
                        </div>

                        <ul className="space-y-3 mb-8 flex-grow">
                            {plan.features.map((feature, idx) => (
                                <li key={idx} className="flex items-start">
                                    <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-sm text-gray-600 leading-snug">{feature}</span>
                                </li>
                            ))}
                        </ul>

                        {/* Button Logic */}
                        {isInstitution || isProfessional ? (
                             <button 
                                onClick={() => navigate('/contact')}
                                className="w-full py-3 px-4 rounded-xl font-semibold text-sm transition-all shadow-sm bg-gray-50 text-gray-900 hover:bg-gray-100 border border-gray-200"
                            >
                                Nous contacter
                            </button>
                        ) : isFree ? (
                            <button 
                                onClick={() => handleFreeSubscription(plan.id)}
                                disabled={activatingFree || hasBlockingSubscription || isAlreadyOnThisPlan}
                                className={`w-full py-3 px-4 rounded-xl font-semibold text-sm transition-all shadow-sm border border-gray-200 ${hasBlockingSubscription || isAlreadyOnThisPlan ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-gray-50 text-gray-900 hover:bg-gray-100'}`}
                            >
                                {activatingFree ? <Loader2 className="animate-spin inline mr-2 h-4 w-4" /> : ''}
                                {isAlreadyOnThisPlan ? 'Plan actuel' : 'Commencer gratuitement'}
                            </button>
                        ) : (
                            <button 
                                onClick={() => handlePaidPlanClick(plan.id)}
                                disabled={hasBlockingSubscription || isAlreadyOnThisPlan}
                                className={`w-full py-3 px-4 rounded-xl font-semibold text-sm transition-all shadow-sm ${hasBlockingSubscription || isAlreadyOnThisPlan ? 'bg-gray-300 text-white cursor-not-allowed' : 'bg-[#6A0D83] text-white hover:bg-[#8B0D90] hover:shadow-md'}`}
                            >
                                {isAlreadyOnThisPlan ? 'Plan actuel' : (isFamily ? 'Essai gratuit 30j' : 'Choisir ce plan')}
                            </button>
                        )}
                    </div>
                )})}
            </section>

            
            {/* FAQ Section*/}
            <section className="bg-white py-24 px-4 border-t border-gray-100">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-gray-900 mb-4">
                        FAQ
                    </h2>
                    <p className="text-center text-gray-500 mb-12">
                        Tout ce que vous devez savoir avant de commencer.
                    </p>

                    <div className="space-y-4">
                        {FAQ_ITEMS.map((item, index) => {
                            const isOpen = openFaqIndex === index;
                            return (
                                <div 
                                    key={index} 
                                    className={`rounded-2xl border transition-colors duration-300 overflow-hidden ${
                                        isOpen ? 'border-helia-purple bg-indigo-50/30' : 'border-gray-200 bg-white hover:border-gray-300'
                                    }`}
                                >
                                    <button
                                        onClick={() => toggleFaq(index)}
                                        className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                                        aria-expanded={isOpen}
                                    >
                                        <span className={`font-semibold text-lg pr-4 ${isOpen ? 'text-helia-purple' : 'text-gray-900'}`}>
                                            {item.question}
                                        </span>
                                        <span className={`flex-shrink-0 ml-4 p-1 rounded-full transition-colors duration-300 ${isOpen ? 'bg-helia-purple text-white' : 'bg-gray-100 text-gray-500'}`}>
                                            {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                                        </span>
                                    </button>
                                    
                                    <div 
                                        className={`transition-all duration-300 ease-in-out overflow-hidden ${
                                            isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                        }`}
                                    >
                                        <div className="px-6 pb-6 pt-0 text-gray-600 leading-relaxed text-base border-t border-transparent">
                                            {item.answer}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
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