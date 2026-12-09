import Layout from "../../components/Template/Layout";
import "./Formations.css";
import { useState } from "react";

const parcours = [
  {
    id: "cdi",
    badge: "RNCP Niveau 6 • Bac+4",
    title: "Parcours Concepteur Développeur Informatique",
    subtitle: "Débouchés métiers visés :",
    jobs: [
      "Développeur Java EE",
      "Analyste programmeur",
      "Ingénieur d'études",
    ],
  },
  {
    id: "moa",
    badge: "RNCP Niveau 7 • Bac+5",
    title: "Parcours Maître d'ouvrage en SI",
    subtitle: "Débouchés métiers visés :",
    jobs: [
      "Assistant à maîtrise d'ouvrage",
      "Consultant fonctionnel",
      "Consultant décisionnel",
    ],
  },
];

export default function Training() {
  // État pour gérer l'ouverture individuelle de chaque parcours
  const [openCards, setOpenCards] = useState({
    cdi: true,
    moa: true,
  });

  // État pour la modale de candidature / information
  const [selectedParcours, setSelectedParcours] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const toggleCard = (id) => {
    setOpenCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleAll = (expand) => {
    setOpenCards({
      cdi: expand,
      moa: expand,
    });
  };

  const handleOpenModal = (title) => {
    setIsSubmitted(false);
    setSelectedParcours(title);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const allOpen = openCards.cdi && openCards.moa;

  return (
    <Layout title={"Nos formations"}>
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        
        {/* En-tête de section avec contrôle global */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-100 border border-gray-200 rounded-2xl p-6 mb-8 shadow-sm">
          <div>
            <span className="inline-block px-3 py-1 mb-2 text-xs font-semibold tracking-wide uppercase rounded-full bg-indigo-100 text-indigo-900">
              Parcours certifiants CEFISI
            </span>
            <h2 className="text-xl md:text-2xl font-bold text-indigo-950">
              Découvrez nos deux grands domaines de spécialisation
            </h2>
            <p className="text-sm text-blue-950/80 mt-1">
              Cliquez sur un parcours pour explorer les débouchés métiers et accéder au programme.
            </p>
          </div>

          <button
            type="button"
            onClick={() => toggleAll(!allOpen)}
            className="self-start sm:self-center shrink-0 cursor-pointer px-4 py-2 rounded-xl bg-white border border-indigo-200 text-indigo-900 text-xs font-semibold hover:bg-indigo-50 transition-colors shadow-xs"
          >
            {allOpen ? "Tout réduire" : "Tout développer"}
          </button>
        </div>

{/* Grille des 2 parcours (Symétrique) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {parcours.map((training) => {
            const isOpen = openCards[training.id];

            return (
              <div
                key={training.id}
                className="flex flex-col justify-between h-full bg-gradient-to-br from-blue-300 to-blue-200 border border-blue-400/50 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300"
              >
                {/* En-tête cliquable de la carte */}
                <div
                  onClick={() => toggleCard(training.id)}
                  className="cursor-pointer flex items-start justify-between gap-4"
                >
                  <div>
                    <span className="inline-block px-2.5 py-0.5 mb-2 text-xs font-bold rounded-md bg-white/80 text-indigo-950">
                      {training.badge}
                    </span>
                    <h2 className="font-bold text-xl text-blue-950 leading-snug md:min-h-[3.5rem] flex items-center">
                      {training.title}
                    </h2>
                  </div>

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-label={isOpen ? "Réduire le parcours" : "Afficher les métiers"}
                    className="shrink-0 p-2 rounded-full bg-white/70 text-blue-950 hover:bg-white transition-colors"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="currentColor"
                      className={`size-5 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m19.5 8.25-7.5 7.5-7.5-7.5"
                      />
                    </svg>
                  </button>
                </div>

                {/* Contenu dépliable (Liste des métiers) */}
                <div
                  className={`grid flex-1 transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100 mt-5 pt-4 border-t border-blue-400/40"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-blue-950/75 mb-3">
                        {training.subtitle}
                      </p>
                      <ul className="training-list space-y-2.5">
                        {training.jobs.map((job) => (
                          <li
                            key={job}
                            className="flex items-center gap-3 bg-white/85 px-4 py-2.5 rounded-xl text-blue-950 font-medium text-sm shadow-xs"
                          >
                            <span className="size-2 rounded-full bg-indigo-600 shrink-0" />
                            {job}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 pt-4 border-t border-blue-400/30 flex justify-end">
                      <button
                        type="button"
                        onClick={() => handleOpenModal(training.title)}
                        className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-indigo-900 hover:bg-indigo-950 active:scale-95 px-4 py-2.5 text-white text-xs font-semibold shadow-sm transition-all"
                      >
                        Candidater / Programme détaillé
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="2"
                          stroke="currentColor"
                          className="size-4"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Modale interactive de demande d'information / candidature */}
      {selectedParcours && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
          onClick={() => setSelectedParcours(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl relative animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedParcours(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 cursor-pointer"
              aria-label="Fermer"
            >
              ✕
            </button>

            {isSubmitted ? (
              <div className="text-center py-6 space-y-3">
                <div className="mx-auto size-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xl font-bold">
                  ✓
                </div>
                <h3 className="text-xl font-bold text-gray-900">Demande enregistrée !</h3>
                <p className="text-sm text-gray-600">
                  Vous recevrez le programme complet pour le{" "}
                  <span className="font-semibold text-indigo-950">{selectedParcours}</span>{" "}
                  ainsi que les modalités d'inscription par email.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedParcours(null)}
                  className="mt-4 px-5 py-2 bg-indigo-900 text-white rounded-xl text-sm font-medium cursor-pointer"
                >
                  Fermer
                </button>
              </div>
            ) : (
              <>
                <span className="inline-block px-2.5 py-0.5 text-xs font-semibold rounded-md bg-blue-100 text-blue-900 mb-2">
                  {selectedParcours}
                </span>
                <h3 className="text-lg font-bold text-indigo-950 mb-1">
                  Recevoir le programme ou candidater
                </h3>
                <p className="text-xs text-gray-500 mb-4">
                  Laissez vos coordonnées pour être recontacté par un conseiller CEFISI.
                </p>

                <form onSubmit={handleSubmit} className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Nom & Prénom *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Camille Martin"
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="camille@email.com"
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Votre demande
                    </label>
                    <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none">
                      <option>Télécharger la brochure & le programme détaillé</option>
                      <option>Déposer ma candidature pour la prochaine session</option>
                      <option>Être rappelé pour un entretien d'orientation</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold text-sm cursor-pointer transition-colors"
                  >
                    Envoyer ma demande
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </Layout>
  );
}