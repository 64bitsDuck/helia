import React, { useState, useEffect } from 'react';
import { Button } from '../components/Button';
import { Cookie, Shield, BarChart, Megaphone, Check } from 'lucide-react';

interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
}

export const Cookies: React.FC = () => {
  const [preferences, setPreferences] = useState<CookiePreferences>({
    essential: true,
    analytics: false,
    marketing: false,
  });
  
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('helia_cookie_preferences');
    if (stored) {
      setPreferences(JSON.parse(stored));
    }
  }, []);

  const handleToggle = (key: keyof CookiePreferences) => {
    if (key === 'essential') return; // Cannot toggle essential
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const savePreferences = (prefs: CookiePreferences) => {
    localStorage.setItem('helia_cookie_preferences', JSON.stringify(prefs));
    setPreferences(prefs);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const acceptAll = () => {
    savePreferences({ essential: true, analytics: true, marketing: true });
  };

  const rejectAll = () => {
    savePreferences({ essential: true, analytics: false, marketing: false });
  };

  const saveSelection = () => {
    savePreferences(preferences);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
           <div className="inline-block p-4 bg-orange-100 rounded-full mb-4">
             <Cookie className="w-10 h-10 text-helia-orange" />
           </div>
           <h1 className="text-3xl font-serif font-bold text-gray-900 mb-4">Gestion des Cookies</h1>
           <p className="text-gray-600 max-w-xl mx-auto">
             Nous utilisons des cookies pour optimiser votre expérience, sécuriser notre site et analyser notre trafic. 
             Vous avez le contrôle total sur ceux que vous souhaitez autoriser.
           </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
            {/* Essential */}
            <div className="p-6 border-b border-gray-100 flex items-start gap-4">
                <div className="p-3 bg-green-100 text-green-700 rounded-lg flex-shrink-0">
                    <Shield size={24} />
                </div>
                <div className="flex-grow">
                    <div className="flex justify-between items-center mb-2">
                        <h3 className="text-lg font-bold text-gray-900">Cookies Nécessaires</h3>
                        <span className="text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full uppercase tracking-wider">Toujours actif</span>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed">
                        Indispensables au bon fonctionnement du site (connexion, sécurité, panier, mémorisation de vos préférences). Ils ne peuvent pas être désactivés.
                    </p>
                </div>
            </div>

            {/* Analytics */}
            <div className="p-6 border-b border-gray-100 flex items-start gap-4">
                <div className="p-3 bg-blue-100 text-blue-700 rounded-lg flex-shrink-0">
                    <BarChart size={24} />
                </div>
                <div className="flex-grow">
                     <div className="flex justify-between items-center mb-2">
                        <h3 className="text-lg font-bold text-gray-900">Analytiques</h3>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                                type="checkbox" 
                                className="sr-only peer"
                                checked={preferences.analytics}
                                onChange={() => handleToggle('analytics')}
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-helia-purple"></div>
                        </label>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed">
                        Nous permettent de comprendre comment vous utilisez le site (pages les plus visitées, temps passé, erreurs) afin d'améliorer nos services. Toutes les données collectées sont anonymisées.
                    </p>
                </div>
            </div>

            {/* Marketing */}
            <div className="p-6 flex items-start gap-4">
                <div className="p-3 bg-purple-100 text-purple-700 rounded-lg flex-shrink-0">
                    <Megaphone size={24} />
                </div>
                <div className="flex-grow">
                     <div className="flex justify-between items-center mb-2">
                        <h3 className="text-lg font-bold text-gray-900">Marketing</h3>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input 
                                type="checkbox" 
                                className="sr-only peer"
                                checked={preferences.marketing}
                                onChange={() => handleToggle('marketing')}
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-helia-purple"></div>
                        </label>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed">
                        Peuvent être utilisés pour vous proposer des contenus ou publicités pertinents sur d'autres sites. Actuellement, Hélia n'utilise pas de cookies publicitaires tiers, mais cette option nous permettrait de le faire à l'avenir pour vous informer de nos offres.
                    </p>
                </div>
            </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col-reverse sm:flex-row gap-4 justify-center items-center">
            <Button variant="outline" className="w-full sm:w-auto !text-gray-600 !border-gray-300 hover:!bg-gray-100" onClick={rejectAll}>
                Tout refuser
            </Button>
            <Button variant="secondary" className="w-full sm:w-auto" onClick={saveSelection}>
                Enregistrer mes choix
            </Button>
            <Button variant="primary" className="w-full sm:w-auto" onClick={acceptAll}>
                Tout accepter
            </Button>
        </div>

        {saved && (
            <div className="fixed bottom-8 right-8 bg-green-600 text-white px-6 py-3 rounded-xl shadow-lg flex items-center animate-fade-in-up z-50">
                <Check size={20} className="mr-2" />
                Préférences enregistrées !
            </div>
        )}
      </div>
    </div>
  );
};