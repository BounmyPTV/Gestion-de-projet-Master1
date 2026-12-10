import Layout from "../../components/Template/Layout";
import "./Accueil.css";
import { useState } from "react";
import { useNavigate } from "react-router";

const sections = [
  {
    title: "Intégrez en quelques mois le secteur du numérique",
    text: "Devenez spécialiste en MOA des SI (analyste fonctionnel, recetteur, chef de projet MOA, PMO, product owner ...) ou développeur en 3 mois + 6 mois en entreprise.",
    more: "Nos étudiants trouvent rapidement un emploi attractif (taux de réussite et d'insertion moyen à 6 mois : 95% en 2021 et 79% en 2022, et salaire moyen de 38k €), et connaissent ensuite une belle évolution dans un secteur en pleine expansion, riche d'opportunités, de diversité, d'innovation et de responsabilités.",
  },
  {
    title: "Des formations reconnues et de haut niveau",
    text: "Nos formations sont certifiées auprès de France compétences au niveau le plus haut : niveau 7 (bac+5) pour la maîtrise d'ouvrage et 6 (bac+4) pour le développement.",
    more: "Intensives, basées sur la pratique et les projets, elles vous rendent opérationnels en quelques mois (3 en centre et 6 en entreprise).",
  },
  {
    title: "Des possibilités de prise en charge du financement",
    text: "Nos formations sont éligibles au CPF (compte personnel de formation). Leur coût de 8850 € HT (10 620 € TTC) peut être pris en charge, en tout ou en partie, par les organismes financeurs : France Travail, Conseil régional, Transipro, OPCO ...",
  },
  {
    title: "Des formations courtes à la carte",
    text: "Nos formations certifiantes sont organisées en blocs de compétences. Il est possible de suivre l'intégralité de chaque parcours, ou simplement le ou les blocs dont vous avez besoin.",
    more: (
      <ul id="formations-a-la-cartes" className="grid grid-cols-1 md:grid-cols-2 gap-2.5 mt-2">
        <li className="bg-white/80 px-3 py-2 rounded-lg text-blue-950 font-medium shadow-xs">
          Recueil et cadrage du besoin (4 jours)
        </li>
        <li className="bg-white/80 px-3 py-2 rounded-lg text-blue-950 font-medium shadow-xs">
          Test et recette d'application informatique (6 jours)
        </li>
        <li className="bg-white/80 px-3 py-2 rounded-lg text-blue-950 font-medium shadow-xs">
          Gestion de pilotage de projet (6 jours)
        </li>
        <li className="bg-white/80 px-3 py-2 rounded-lg text-blue-950 font-medium shadow-xs">
          Transformation numérique (3 jours)
        </li>
        <li className="bg-white/80 px-3 py-2 rounded-lg text-blue-950 font-medium shadow-xs">
          Base de données et SQL (6 jours)
        </li>
        <li className="bg-white/80 px-3 py-2 rounded-lg text-blue-950 font-medium shadow-xs">
          UML (4 jours)
        </li>
      </ul>
    ),
  },
];

function Section({ title, text, more }) {
  const [isSectionOpen, setIsSectionOpen] = useState(false);

  function toggleSection() {
    setIsSectionOpen(!isSectionOpen);
  }

  return (
    <section className="my-6">
      <div
        onClick={more ? toggleSection : undefined}
        className={`flex flex-col bg-gradient-to-r from-blue-300 to-blue-200 border border-blue-400/50 rounded-2xl px-6 py-6 shadow-sm transition-all duration-300 ${
          more ? "cursor-pointer hover:shadow-md hover:-translate-y-0.5" : ""
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg md:text-xl font-bold text-blue-950">{title}</h2>
          {more && (
            <button
              type="button"
              aria-expanded={isSectionOpen}
              aria-label={isSectionOpen ? "Réduire" : "En savoir plus"}
              className="shrink-0 p-2 rounded-full bg-white/60 text-blue-900 hover:bg-white transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className={`size-5 transition-transform duration-300 ${
                  isSectionOpen ? "rotate-180" : "rotate-0"
                }`}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
          )}
        </div>

        <p className="mt-3 text-blue-950/90 leading-relaxed">{text}</p>

        {/* Contenu dépliable fluide (CSS Grid transition) */}
        {more && (
          <div
            className={`grid transition-all duration-300 ease-in-out ${
              isSectionOpen ? "grid-rows-[1fr] opacity-100 mt-4 pt-4 border-t border-blue-400/40" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden text-blue-950 text-sm md:text-base leading-relaxed">
              {more}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default function Home() {
  const navigate = useNavigate();

  // Détection de la session en cours (Étudiant ou Admin)
  const token = localStorage.getItem("cefisi_token");
  const userRole = localStorage.getItem("cefisi_role");
  const userEmail = localStorage.getItem("cefisi_admin_email");

  // État pour gérer l'ouverture de la modale interactive (Candidature ou Contact)
  const [modalType, setModalType] = useState(null); // 'candidature' | 'contact' | null
  const [formSubmitted, setFormSubmitted] = useState(false);

  const openModal = (type) => {
    setFormSubmitted(false);
    setModalType(type);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const handleAccessSpace = () => {
    if (!token) {
      navigate("/connexion");
    } else if (userRole === "admin") {
      navigate("/admin");
    } else {
      navigate("/espace-etudiant");
    }
  };

  return (
    <Layout title={"La reconversion agile en informatique d'entreprise"}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">

        {/* BARRE INTERACTIVE D'ACCÈS ÉTUDIANT / CONNEXION */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r from-indigo-950 via-blue-900 to-blue-800 text-white rounded-2xl px-6 py-4 shadow-md border border-blue-700/40">
          <div className="flex items-center gap-3.5">
            <div className="size-10 rounded-xl bg-white/15 backdrop-blur-xs flex items-center justify-center shrink-0 border border-white/20">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className="size-5 text-blue-200">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-bold tracking-wide">
                {token
                  ? `Connecté : ${userEmail}`
                  : "Portail Étudiant & Espace Pédagogique CEFISI"}
              </p>
              <p className="text-xs text-blue-200">
                {token
                  ? userRole === "admin"
                    ? "Accédez au tableau de bord d'administration des formations."
                    : "Consultez vos supports de cours, ressources et notes d'évaluation."
                  : "Connectez-vous pour accéder à vos cours, notes et ressources en ligne."}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {!token && (
              <button
                type="button"
                onClick={() => navigate("/inscription")}
                className="cursor-pointer px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-95"
              >
                Créer un compte
              </button>
            )}
          
          </div>
        </div>
        
        {/* BLOC 1 : Présentation CEFISI + Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-gray-100 border border-gray-200 rounded-2xl p-6 shadow-sm">
          <div className="lg:col-span-7 space-y-4">
            <div>
              <span className="inline-block px-3 py-1 mb-2 text-xs font-semibold tracking-wide uppercase rounded-full bg-indigo-100 text-indigo-900">
                Centre de Formation d'Apprentis
              </span>
              <h2 className="text-xl md:text-2xl font-bold text-indigo-950">
                CEFISI : le CFA aux formations courtes et modulaires
              </h2>
              <p className="mt-2 text-sm md:text-base text-blue-950/85 leading-relaxed">
                Adaptées aux salariés, aux étudiants en recherche d’une réorientation, et aux entreprises, développez vos compétences en gestion de projet, pilotage SI, spécialisations en développement MOA, No Code et Blockchain.
              </p>
            </div>

            <div className="bg-white/80 rounded-xl p-4 border border-gray-200/80">
              <h3 className="text-base md:text-lg font-semibold text-indigo-950 mb-2">
                Toutes les formations peuvent être financées ou prises en charge.
              </h3>
              <ul id="fpec" className="space-y-1.5 text-sm font-medium text-gray-800">
                <li className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-indigo-600 shrink-0" />
                  Certifications reconnues RNCP
                </li>
                <li className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-indigo-600 shrink-0" />
                  Éligible CPF et accessible via la VAE
                </li>
                <li className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-indigo-600 shrink-0" />
                  Possibilité d'obtenir un bloc de compétences
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <img
              src="figure-insertion-2022.png"
              alt="Chiffres clés de l'insertion professionnelle CEFISI"
              className="rounded-xl shadow-md max-h-72 object-contain bg-white p-2 transition-transform duration-300 hover:scale-[1.02]"
            />
          </div>
        </div>

        {/* BLOC 2 : Prochaines sessions & Alternance */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 my-8">
          
          {/* Carte Prochaines Sessions */}
          <div className="flex flex-col justify-between bg-gradient-to-br from-blue-500 to-blue-400 text-white rounded-2xl p-6 shadow-md">
            <div>
              <h2 className="text-xl font-bold">Démarrage des prochaines sessions :</h2>
              <p className="text-sm text-blue-50 mt-1 mb-4">
                Deux rentrées sont programmées en 2026 pour vous former aux métiers du numérique :
              </p>

              <div className="space-y-3">
                <div className="bg-white/15 backdrop-blur-xs hover:bg-white/25 transition-colors rounded-xl p-3.5 border border-white/20">
                  <div className="flex items-start gap-3">
                    <span className="px-2.5 py-1 text-xs font-bold bg-white text-blue-900 rounded-md shrink-0">
                      26/10
                    </span>
                    <div>
                      <a href="#moa" onClick={(e) => { e.preventDefault(); openModal("candidature"); }} className="font-semibold text-white hover:underline block">
                        Spécialiste en maîtrise d'ouvrage des systèmes d'information (MOA SI)
                      </a>
                      <span className="text-xs text-blue-100 block mt-0.5">
- RNCP 7, équivalent bac+5
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-white/15 backdrop-blur-xs hover:bg-white/25 transition-colors rounded-xl p-3.5 border border-white/20">
                  <div className="flex items-start gap-3">
                    <span className="px-2.5 py-1 text-xs font-bold bg-white text-blue-900 rounded-md shrink-0">
                      07/11
                    </span>
                    <div>
                      <a href="#cda" onClick={(e) => { e.preventDefault(); openModal("candidature"); }} className="font-semibold text-white hover:underline block">
                        Concepteur Développeur d’Applications CDA ET CDA No Code
                      </a>
                      <span className="text-xs text-blue-100 block mt-0.5">
- RNCP 6, équivalent bac+4
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-white/15 backdrop-blur-xs hover:bg-white/25 transition-colors rounded-xl p-3.5 border border-white/20">
                  <div className="flex items-start gap-3">
                    <span className="px-2.5 py-1 text-xs font-bold bg-blue-900 text-white rounded-md shrink-0">
                      Prochainement
                    </span>
                    <div>
                      <a href="#blockchain" onClick={(e) => { e.preventDefault(); openModal("contact"); }} className="font-semibold text-white hover:underline block">
                        Chef de projet de solutions Blockchain
                      </a>
                      <span className="text-xs text-blue-100 block mt-0.5">
- Contactez-nous pour plus d'informations
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center mt-6">
              <button
                type="button"
                onClick={() => openModal("candidature")}
                className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-red-500 hover:bg-red-600 active:scale-95 px-5 py-3 text-white font-semibold text-sm shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="size-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m12.75 15 3-3m0 0-3-3m3 3h-7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
                Envoyer ma candidature
              </button>
            </div>
          </div>

          {/* Carte Alternance & Accompagnement */}
          <div className="flex flex-col justify-between bg-gray-100 border border-gray-200 rounded-2xl p-6 shadow-sm">
            <div className="space-y-3">
              <h2 className="text-lg font-semibold text-indigo-900">
                Parcours en alternance alliant formation et expérience en entreprise
              </h2>
              <h2 className="text-xl font-bold text-gray-800 leading-snug">
                Un accompagnement personnalisé pour réussir votre insertion professionnelle
              </h2>
              <p className="text-gray-600 leading-relaxed pt-1">
                Étudiant, salarié ou entreprise, trouvez la formation adaptée à vos besoin.
                <br />
                Donnez un nouvel élan à votre projet professionnel.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-200 text-center space-y-4">
              <p className="text-sm font-semibold text-amber-700 bg-amber-50 border border-amber-200 rounded-lg py-2 px-3">
                Candidatez dès maintenant car les places sont limitées
              </p>
              <button
                type="button"
                onClick={() => openModal("contact")}
                className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-semibold text-sm shadow-md transition-all duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="size-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                </svg>
                Contactez-nous pour plus d'informations
              </button>
            </div>
          </div>
        </div>

        {/* BLOC 3 : Sections Accordéons Interactives */}
        <div className="my-10">
          {sections.map((section) => (
            <Section key={section.title} {...section} />
          ))}
        </div>

        {/* BLOC 4 : Partenaires */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-center text-xs font-semibold uppercase tracking-wider text-gray-400 mb-6">
            Nos partenaires & financeurs
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
            <div className="h-16 flex items-center justify-center p-2 transition-transform duration-300 hover:scale-105">
              <img className="max-h-full object-contain" src="/partenaire-france-travail.png" alt="Logo France Travail" />
            </div>
            <div className="h-16 flex items-center justify-center p-2 transition-transform duration-300 hover:scale-105">
              <img className="max-h-full object-contain" src="/partenaire-regionIDF.png" alt="Logo Région IDF" />
            </div>
            <div className="h-16 flex items-center justify-center p-2 transition-transform duration-300 hover:scale-105">
              <img className="max-h-full object-contain" src="/partenaire-yogosha.png" alt="Logo Yogosha" />
            </div>
            <div className="h-16 flex items-center justify-center p-2 transition-transform duration-300 hover:scale-105">
              <img className="max-h-full object-contain" src="/partenaire-afmtelethon.jpg" alt="AFMTéléthon" />
            </div>
          </div>
        </div>

      </div>

      {/* MODALE INTERACTIVE POUR LES BOUTONS D'ACTION */}
      {modalType && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
          onClick={() => setModalType(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl relative animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalType(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 cursor-pointer"
              aria-label="Fermer"
            >
              ✕
            </button>

            {formSubmitted ? (
              <div className="text-center py-6 space-y-3">
                <div className="mx-auto size-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xl font-bold">
                  ✓
                </div>
                <h3 className="text-xl font-bold text-gray-900">Demande envoyée !</h3>
                <p className="text-sm text-gray-600">
                  Merci pour votre intérêt envers le CEFISI. Notre équipe pédagogique vous recontactera très rapidement.
                </p>
                <button
                  type="button"
                  onClick={() => setModalType(null)}
                  className="mt-4 px-5 py-2 bg-indigo-900 text-white rounded-xl text-sm font-medium cursor-pointer"
                >
                  Fermer
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold text-indigo-950 mb-1">
                  {modalType === "candidature" ? "Envoyer ma candidature" : "Contactez le CEFISI"}
                </h3>
                <p className="text-xs text-gray-500 mb-4">
                  Remplissez ce formulaire rapide, un conseiller vous répondra sous 24h.
                </p>

                <form onSubmit={handleFormSubmit} className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Nom & Prénom *</label>
                    <input type="text" required placeholder="Ex: Marie Dupont" className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Email *</label>
                    <input type="email" required placeholder="exemple@email.com" className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Formation souhaitée</label>
                    <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none">
                      <option>Spécialiste MOA SI (RNCP 7 - Rentrée 26/10)</option>
                      <option>Concepteur Développeur CDA / No Code (RNCP 6 - Rentrée 07/11)</option>
                      <option>Chef de projet Blockchain</option>
                      <option>Formation courte à la carte</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Message (optionnel)</label>
                    <textarea rows="3" placeholder="Précisez votre situation (salarié, demandeur d'emploi, alternance...)" className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"></textarea>
                  </div>
                  <button
                    type="submit"
                    className={`w-full py-2.5 rounded-xl text-white font-semibold text-sm cursor-pointer transition-colors ${
                      modalType === "candidature" ? "bg-red-500 hover:bg-red-600" : "bg-emerald-500 hover:bg-emerald-600"
                    }`}
                  >
                    {modalType === "candidature" ? "Valider ma pré-candidature" : "Envoyer ma demande"}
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