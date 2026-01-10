import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { User, Calendar, Settings, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-serif font-bold text-gray-900">
              Bonjour, {user?.firstName} !
            </h1>
            <p className="text-gray-600">Bienvenue sur votre espace personnel Hélia.</p>
          </div>
          <Button variant="outline" className="mt-4 md:mt-0 !text-helia-purple !border-helia-purple hover:!bg-helia-purple hover:!text-white" onClick={logout}>
            <LogOut className="w-4 h-4 mr-2" />
            Déconnexion
          </Button>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Profile Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center mb-4">
              <div className="p-3 bg-helia-orange/10 rounded-full text-helia-orange mr-4">
                <User size={24} />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Mon Profil</h2>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between border-b border-gray-50 pb-2">
                <span className="text-gray-500">Nom complet</span>
                <span className="font-medium">{user?.firstName} {user?.lastName}</span>
              </div>
              <div className="flex justify-between border-b border-gray-50 pb-2">
                <span className="text-gray-500">Email</span>
                <span className="font-medium">{user?.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Membre depuis</span>
                <span className="font-medium">
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                </span>
              </div>
            </div>
          </div>

          {/* Subscription Card (Mocked for now) */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
             <div className="flex items-center mb-4">
              <div className="p-3 bg-helia-purple/10 rounded-full text-helia-purple mr-4">
                <Calendar size={24} />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Mon Abonnement</h2>
            </div>
            <div className="text-center py-6">
              <p className="text-gray-500 mb-4">Vous n'avez pas encore d'abonnement actif.</p>
              <Button onClick={() => navigate('/pricing')} size="sm" variant="primary">Découvrir les offres</Button>
            </div>
          </div>

          {/* Actions */}
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
             <div className="flex items-center mb-4">
              <div className="p-3 bg-gray-100 rounded-full text-gray-600 mr-4">
                <Settings size={24} />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Paramètres</h2>
            </div>
            <ul className="space-y-3">
              <li>
                <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-50 text-gray-700 transition-colors">
                  Gérer ma famille
                </button>
              </li>
              <li>
                <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-50 text-gray-700 transition-colors">
                  Préférences de notification
                </button>
              </li>
              <li>
                 <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-50 text-red-600 transition-colors">
                  Supprimer mon compte
                </button>
              </li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};