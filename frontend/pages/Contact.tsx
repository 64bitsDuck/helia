import React, { useState }from "react";
import { API_BASE_URL } from '../constants'

export const Contact: React.FC = () => {
  const [form, setForm] = useState({ 
    prenom: "", 
    nom: "", 
    entreprise: "", 
    email: "", 
    telephone: "",
    message: "",
    agreeToPolicy: false 
  });
  const [status, setStatus] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Envoi en cours...");
    
    const contactData = {
      name: `${form.prenom} ${form.nom}`.trim(),
      email: form.email,
      telephone: form.telephone,
      subject: form.entreprise || "Demande de contact",
      message: form.message,
      agreePolicy: form.agreeToPolicy
    };

    try {
      const response = await fetch(API_BASE_URL + '/api/contact', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactData),
      });
      
      if (response.ok) {
        setStatus("Message envoyé avec succès !");
        setForm({ 
          prenom: "", 
          nom: "", 
          entreprise: "", 
          email: "", 
          telephone: "",
          message: "",
          agreeToPolicy: false 
        });
      } else {
        const errorData = await response.json();
        setStatus(`Erreur: ${errorData.message || "Erreur lors de l'envoi"}`);
      }
    } catch (error) {
      setStatus("Erreur réseau. Vérifiez que le serveur est démarré.");
      console.error("Erreur:", error);
    }
  };

  return (
    <div className="isolate bg-white px-6 py-24 sm:py-32 lg:px-8">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
      >
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="relative left-1/2 -z-10 aspect-1155/678 w-144.5 max-w-none -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-40rem)] sm:w-288.75"
        />
      </div>
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-8 leading-relaxed"> 
            Nous contacter
        </h1>
        <p className="mt-2 text-lg/8 text-gray-600">
          Nous serions ravis d&apos;entendre parler de vous. Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="mx-auto mt-16 max-w-xl sm:mt-20">
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 ">
          <div>
            <label htmlFor="prenom" className="block text-sm/6 font-semibold text-gray-900">
              Prénom <span className="text-red-600">*</span>
            </label>
            <div className="mt-2.5">
              <input
              id="prenom"
              name="prenom"
              type="text"
              placeholder="Hypolite"
              autoComplete="given-name"
              value={form.prenom}
              onChange={handleChange}
              required
              className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 border placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
              />
            </div>
          </div>
          <div>
            <label htmlFor="nom" className="block text-sm/6 font-semibold text-gray-900">
              Nom <span className="text-red-600">*</span>
            </label>
            <div className="mt-2.5">
              <input
                id="nom"
                name="nom"
                type="text"
                placeholder="Bertrand"
                autoComplete="family-name"
                value={form.nom}
                onChange={handleChange}
                required
                className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 border placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="entreprise" className="block text-sm/6 font-semibold text-gray-900">
              Entreprise
            </label>
            <div className="mt-2.5">
              <input
                id="entreprise"
                name="entreprise"
                type="text"
                autoComplete="organization"
                value={form.entreprise}
                onChange={handleChange}
                className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 border placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="email" className="block text-sm/6 font-semibold text-gray-900">
              Email <span className="text-red-600">*</span>
            </label>
            <div className="mt-2.5">
              <input
                id="email"
                name="email"
                type="email"
                placeholder="hypolite.bertrand@example.com"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                required
                className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 border placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="telephone" className="block text-sm/6 font-semibold text-gray-900">
                Numéro de téléphone <span className="text-red-600">*</span>
            </label>
            <div className="mt-2.5">
              <div className="flex rounded-md bg-white outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600 focus:outline-indigo-600">
                <input
                  id="telephone"
                  name="telephone"
                  type="tel"
                  placeholder="06 12 34 56 78"
                  value={form.telephone}
                  onChange={handleChange}
                  required
                  className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 border placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
                />
              </div>
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="message" className="block text-sm/6 font-semibold text-gray-900">
              Message <span className="text-red-600">*</span>
            </label>
            <div className="mt-2.5">
              <textarea
                id="message"
                name="message"
                placeholder="Votre message ici..."
                rows={4}
                value={form.message}
                onChange={handleChange}
                required
                className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 border placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600"
              />
            </div>
          </div>
          <div className="flex gap-x-4 sm:col-span-2">
            <div className="flex h-6 items-center">
                <div className="group relative inline-flex w-8 shrink-0 rounded-full bg-gray-200 p-px inset-ring inset-ring-gray-900/5 outline-offset-2 outline-indigo-600 transition-colors duration-200 ease-in-out has-[input:checked]:bg-indigo-600 has-[input:focus-visible]:outline-2">
                <span className="size-4 rounded-full bg-white shadow-xs ring-1 ring-gray-900/5 transition-transform duration-200 ease-in-out group-has-[input:checked]:translate-x-3.5" />
                <input
                  id="agree-to-policies"
                  name="agreeToPolicy"
                  type="checkbox"
                  aria-label="Agree to policies"
                  checked={form.agreeToPolicy}
                  onChange={handleChange}
                  required
                  className="absolute inset-0 size-full appearance-none cursor-pointer focus:outline-hidden"
                />
                </div>
            </div>
            <label htmlFor="agree-to-policies" className="text-sm/6 text-gray-600">
              En sélectionnant ceci, vous acceptez notre{' '}
              <a href="#" className="font-semibold whitespace-nowrap text-indigo-600">
                politique de confidentialité 
              </a>
              . <span className="text-red-600">*</span>
            </label>
          </div>
        </div>
        <div className="mt-10">
          <button
            type="submit"
            disabled={status === "Envoi en cours..."}
            className="block w-full rounded-md bg-indigo-600 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === "Envoi en cours..." ? "Envoi en cours..." : "Envoyer"}
          </button>
          {status && status !== "Envoi en cours..." && (
            <p className={`mt-4 text-center text-sm ${status.includes("succès") ? "text-green-600" : "text-red-600"}`}>
              {status}
            </p>
          )}
        </div>
      </form>
    </div>
  )
}