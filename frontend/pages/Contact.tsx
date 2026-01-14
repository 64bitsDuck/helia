import React, { useState } from "react";
import { Link } from 'react-router-dom';
import { contactService, ContactData } from '../services/contact.service';
import { Loader2, AlertCircle, CheckCircle, Mail, Phone, User, FileText } from 'lucide-react';
import { Button } from "../components/Button";

export const Contact: React.FC = () => {
  const [form, setForm] = useState<ContactData>({ 
    name: "", 
    email: "", 
    telephone: "",
    subject: "",
    message: "",
    agreePolicy: false 
  });
  
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: "" });
    
    try {
      await contactService.sendMessage(form);
      
      setStatus({ type: 'success', message: "Votre message a été envoyé avec succès ! Nous vous répondrons bientôt." });
      setForm({ 
        name: "", 
        email: "", 
        telephone: "",
        subject: "",
        message: "",
        agreePolicy: false 
      });
    } catch (error: any) {
      setStatus({ type: 'error', message: error.message || "Une erreur est survenue lors de l'envoi." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative bg-white isolate">
       {/* Background Decoration */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
      >
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="relative left-1/2 -z-10 aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-40rem)] sm:w-[72.1875rem]"
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6"> 
              Nous contacter
          </h1>
          <p className="text-lg leading-8 text-gray-600">
            Une question sur nos offres ? Besoin d'aide technique ? <br/>
            Remplissez le formulaire ci-dessous, notre équipe vous répondra sous 24h.
          </p>
        </div>

        <div className="mx-auto max-w-xl bg-white rounded-3xl shadow-xl p-8 sm:p-12 border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {status.message && (
              <div className={`p-4 rounded-xl flex items-start ${status.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                 {status.type === 'success' ? <CheckCircle className="w-5 h-5 mr-3 mt-0.5" /> : <AlertCircle className="w-5 h-5 mr-3 mt-0.5" />}
                 <span>{status.message}</span>
              </div>
            )}

            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">
                Nom complet <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Jean Dupont"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="block w-full pl-10 rounded-lg border border-gray-300 py-3 text-gray-900 shadow-sm focus:ring-2 focus:ring-helia-purple focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                  Email <span className="text-red-600">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="jean@example.com"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="block w-full pl-10 rounded-lg border border-gray-300 py-3 text-gray-900 shadow-sm focus:ring-2 focus:ring-helia-purple focus:border-transparent transition-all"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="telephone" className="block text-sm font-semibold text-gray-900 mb-2">
                  Téléphone <span className="text-red-600">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Phone className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="telephone"
                    name="telephone"
                    type="tel"
                    placeholder="06 12 34 56 78"
                    value={form.telephone}
                    onChange={handleChange}
                    required
                    className="block w-full pl-10 rounded-lg border border-gray-300 py-3 text-gray-900 shadow-sm focus:ring-2 focus:ring-helia-purple focus:border-transparent transition-all"
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-semibold text-gray-900 mb-2">
                Sujet <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FileText className="h-5 w-5 text-gray-400" />
                  </div>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="Demande d'information..."
                  value={form.subject}
                  onChange={handleChange}
                  required
                  className="block w-full pl-10 rounded-lg border border-gray-300 py-3 text-gray-900 shadow-sm focus:ring-2 focus:ring-helia-purple focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">
                Message <span className="text-red-600">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Votre message ici..."
                rows={4}
                value={form.message}
                onChange={handleChange}
                required
                className="block w-full rounded-lg border border-gray-300 py-3 px-4 text-gray-900 shadow-sm focus:ring-2 focus:ring-helia-purple focus:border-transparent transition-all resize-y"
              />
            </div>

            <div className="flex gap-x-3 items-start">
              <div className="flex h-6 items-center">
                <input
                  id="agreePolicy"
                  name="agreePolicy"
                  type="checkbox"
                  checked={form.agreePolicy}
                  onChange={handleChange}
                  required
                  className="h-4 w-4 rounded border-gray-300 text-helia-purple focus:ring-helia-purple cursor-pointer"
                />
              </div>
              <label htmlFor="agreePolicy" className="text-sm text-gray-600">
                En sélectionnant ceci, vous acceptez notre{' '}
                <Link to="/privacy" className="font-semibold text-helia-purple hover:underline">
                  politique de confidentialité
                </Link>
                . <span className="text-red-600">*</span>
              </label>
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                disabled={loading}
                className="w-full justify-center py-3"
              >
                {loading ? <><Loader2 className="animate-spin mr-2" size={20} /> Envoi en cours...</> : "Envoyer le message"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};