import Layout from "../../components/Template/Layout";
import "./MoaPage.css";
import { useState } from "react";

const blocsCompetences = [
  {
    id: "bloc-1",
    title: "Recueillir et analyser le besoin métier",
    columns: [
      {
        heading: "Acquérir et formaliser la connaissance métier",
        items: [
          "Acquérir la connaissance métier du client pour faire en sorte que les applications de son SI soient adaptées à son métier et le servent au mieux.",
          "Structurer et mettre en forme cette connaissance avec les outils adaptés pour que les équipes projet l'exploitent facilement.",
          "Identifier les acteurs et l'enchaînement de leurs actions pour définir précisément les processus métier.",
          "Vérifier auprès du client que le recueil est correct, pour disposer d'une connaissance validée.",
        ],
      },
      {
        heading: "Cadrer le besoin ou le projet",
        items: [
          "Affiner de façon itérative le besoin initial, pour définir un objectif atteignable, vérifiable, précis, inscrit dans le temps et apportant de la valeur à l'entreprise.",
          "Déterminer les parties prenantes du projet et leurs attentes pour ajuster l'objectif du projet et anticiper l'accompagnement au changement.",
          "Réaliser l'état des lieux autour du projet pour identifier les impacts de celui-ci sur son environnement, notamment les applications existantes, et tirer parti du travail déjà effectué sur le sujet.",
          "Estimer les enjeux et les risques du projet pour aider à décider de sa réalisation ou non.",
          "Identifier les grandes fonctionnalités pour délimiter le projet et aider à estimer la charge et le délai requis.",
          "Trouver et évaluer les solutions envisageables pour choisir la plus convenable.",
          "Synthétiser tous ces éléments dans une note de cadrage pour aider à décider de lancer ou pas le projet.",
        ],
      },
      {
        heading: "Recueillir et formaliser les besoins du client",
        items: [
          "Organiser et conduire des réunions et interviews avec des référents métier pour élaborer les spécifications.",
          "Animer une réunion d'affinage du besoin (en méthodes agiles) pour fixer l'objectif de la prochaine itération.",
          "Identifier les rôles des utilisateurs de l'application et leurs relations pour préciser les fonctionnalités offertes à chacun.",
          "Transcrire un besoin textuel en scénarios utilisateur pour couvrir les cas normal, alternatif et d'échec des fonctionnalités à développer.",
          "Organiser les cas d'utilisation en précisant leur contour et leurs relations pour définir des fonctionnalités facilement compréhensibles et validables.",
          "Identifier le bénéfice apporté par chaque cas d'utilisation pour les prioriser et centrer l'analyse sur la valeur à produire.",
          "Prioriser les fonctionnalités pour créer le maximum de valeur le plus tôt possible.",
          "Définir les tests fonctionnels des fonctionnalités pour préciser celles-ci et préparer la recette.",
          "Synthétiser le besoin dans un cahier des charges ou un appel d'offres pour établir le périmètre contractuel du projet à mener.",
        ],
      },
    ],
  },
  {
    id: "bloc-2",
    title: "Collaborer avec la maîtrise d'œuvre sur la conception d'applications et l'urbanisation du SI",
    description:
      "Ce bloc de compétences couvre la collaboration étroite avec les équipes techniques (MOE) lors de la conception fonctionnelle et technique, ainsi que l'intégration cohérente des applications dans l'architecture et l'urbanisation du système d'information.",
  },
  {
    id: "bloc-3",
    title: "Recetter une application informatique",
    description:
      "Ce bloc de compétences couvre l'élaboration de la stratégie et des cahiers de recette, l'exécution des tests fonctionnels, le suivi des anomalies et la validation de la conformité de l'application avant mise en production.",
  },
  {
    id: "bloc-4",
    title: "Conduire un projet informatique",
    description:
      "Ce bloc de compétences couvre le pilotage opérationnel du projet SI (planification, budget, ressources, risques, animation des instances et suivi de l'avancement en cycle en V ou méthodes agiles).",
  },
  {
    id: "bloc-5",
    title: "Accompagner la transformation numérique de l'entreprise",
    description:
      "Ce bloc de compétences couvre la conduite du changement auprès des utilisateurs, la formation, la communication et l'alignement des évolutions du SI avec la stratégie globale de l'entreprise.",
  },
];

export default function FormationMoa() {
  // Le premier bloc est ouvert par défaut comme sur la maquette CEFISI
  const [openBlocId, setOpenBlocId] = useState("bloc-1");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const toggleBloc = (id) => {
    setOpenBlocId((prev) => (prev === id ? null : id));
  };

  const handleOpenModal = (e) => {
    e.preventDefault();
    setIsSubmitted(false);
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <Layout title={"FORMATION MOA EN SI"}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 text-gray-800">
        
        {/* EN-TÊTE DE FORMATION + BADGE PDF RNCP */}
        <div className="relative flex flex-col md:flex-row items-center justify-center mb-8">
          <div className="text-center max-w-2xl">
            <h1 className="text-xl sm:text-2xl font-medium text-gray-900">
              Spécialiste en maîtrise d'ouvrage des SI
            </h1>
            <p className="mt-1 text-base sm:text-lg text-gray-900 leading-snug">
              <a
                href="#rncp-niveau-7"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("blocs-competences")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-[#1a56db] hover:underline font-medium"
              >
                Titre RNCP de niveau 7 (bac+5)
              </a>{" "}
              financée par la région ile de France et éligible CPF
            </p>
            <p className="mt-1 text-base sm:text-lg font-medium text-gray-900">
              750 heures sur une année
            </p>
          </div>

          {/* Bouton PDF RNCP Niveau 7 à droite */}
          <a
            href="#pdf-rncp-7"
            onClick={handleOpenModal}
            title="Télécharger la fiche RNCP Niveau 7 (PDF)"
            className="mt-4 md:mt-0 md:absolute md:right-4 group flex flex-col items-center text-[#1a56db] hover:scale-105 transition-transform duration-200"
          >
            <div className="relative flex items-center justify-center w-14 h-16">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-14 h-14 text-[#2563eb] group-hover:text-[#1d4ed8] transition-colors"
              >
                <path d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0 0 16.5 9h-1.875a1.875 1.875 0 0 1-1.875-1.875V5.25A3.75 3.75 0 0 0 9 1.5H5.625Z" />
                <path d="M12.971 1.816A5.23 5.23 0 0 1 14.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 0 1 3.434 1.279 9.768 9.768 0 0 0-6.963-6.963Z" />
              </svg>
              <span className="absolute bottom-2.5 text-[10px] font-extrabold tracking-tight text-white">
                PDF
              </span>
            </div>
            <span className="text-xs font-medium mt-0.5 group-hover:underline">
              RNCP Niveau 7
            </span>
          </a>
        </div>

        {/* ENCART PROCHAINE SESSION */}
        <div className="bg-[#f3f4f6] border border-gray-200/90 rounded-md p-6 mb-10 shadow-2xs transition-shadow hover:shadow-sm">
          <h2 className="text-lg sm:text-xl font-normal text-[#7e22ce] mb-3">
            Prochaine session : le 26 octobre 2026. Contactez-nous dès à présent.
          </h2>
          <div className="text-sm text-gray-800 space-y-0.5 leading-relaxed">
            <p className="font-bold">Le recrutement pour les sessions de 2026 est ouvert,</p>
            <p className="font-bold">prochaine session le 26 octobre 2026 !</p>
            <p className="font-bold">n'hésitez pas à candidater dès à présent !</p>
            <p className="text-gray-700 pt-0.5">
              Nous sommes disponibles pour répondre à vos différentes questions.
            </p>
          </div>
          <div className="mt-4">
            <button
              type="button"
              onClick={handleOpenModal}
              className="cursor-pointer text-base font-medium text-[#881337] hover:text-[#be123c] hover:underline inline-flex items-center gap-1.5 transition-colors"
            >
              Postuler
              <span aria-hidden="true" className="text-sm">→</span>
            </button>
          </div>
        </div>

        {/* SECTION 2 COLONNES : ACTIVITÉS & ÉVALUATION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
          
          {/* Colonne Gauche : Activités */}
          <div>
            <h2 className="text-xl font-medium text-gray-900 mb-2">Activités</h2>
            <p className="text-sm text-[#1a56db] mb-4">
              La certification couvre 5 activités :
            </p>
            <ol className="list-decimal list-outside ml-6 space-y-2 text-sm text-gray-800">
              <li>Analyser des besoins du client dans le cadre d'un projet relatif à son système d'information (projet SI)</li>
              <li>Manager un projet SI (Système d'information)</li>
              <li>Préparer et réaliser la recette d'une application informatique</li>
              <li>Collaborer avec</li>
              <li>Intégrer du projet SI dans la transformation numérique de l'entreprise</li>
            </ol>
            <p className="mt-4 text-sm text-[#1a56db]">
              <a
                href="#blocs-competences"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("blocs-competences")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="hover:underline"
              >
                Ces activités sont détaillées en compétences ci-dessous.
              </a>
            </p>
          </div>

          {/* Colonne Droite : Évaluation */}
          <div>
            <h2 className="text-xl font-medium text-gray-900 mb-2">Évaluation</h2>
            <p className="text-sm text-[#1a56db] mb-4">
              Le jury évalue l'ensemble des compétences via :
            </p>

            <div className="space-y-4 text-sm">
              <p className="font-semibold text-[#1a56db]">Modalités d'évaluation :</p>

              <div>
                <p className="font-semibold text-[#1a56db]">
                  Évaluation 1 du bloc 1 type d'évaluation :
                </p>
                <p className="text-[#1a56db] mt-1 leading-relaxed">
                  Soutenance orale avec remise d'un rapport écrit sur un projet SI réalisé en amont, portant sur une demande par un client d'une évolution fonctionnelle de son système d'information.
                </p>
              </div>

              <div>
                <p className="font-semibold text-[#1a56db]">
                  Évaluation 1 du bloc 2 type d'évaluation :
                </p>
                <p className="text-[#1a56db] mt-1 leading-relaxed">
                  Soutenance orale avec remise d'un rapport écrit sur un projet SI réalisé en amont.
                </p>
              </div>

              <div>
                <p className="font-semibold text-[#1a56db]">
                  Évaluation 1 du bloc 3 type d'évaluation :
                </p>
                <p className="text-[#1a56db] mt-1 leading-relaxed">
                  Soutenance orale avec remise d'un rapport écrit sur un projet de recette réalisé en amont.
                </p>
              </div>

              <div>
                <p className="font-semibold text-[#1a56db]">
                  Évaluation 1 du bloc 4 type d'évaluation :
                </p>
                <p className="text-[#1a56db] mt-1 leading-relaxed">
                  Soutenance orale avec remise d'un rapport écrit sur un projet SI réalisé en amont, portant sur une demande par un client d'une évolution fonctionnelle de son système d'information.
                </p>
              </div>

              <div>
                <p className="font-semibold text-[#1a56db]">
                  Evaluation 1 du bloc 5 type d'évaluation :
                </p>
                <p className="text-[#1a56db] mt-1 leading-relaxed">
                  Soutenance orale avec remise d'un rapport écrit sur une étude réalisée en amont, portant sur une problématique relative au SI, en lien avec la stratégie de l'entreprise
                </p>
              </div>

              <ol className="list-decimal list-outside ml-6 pt-2 text-xs text-gray-700">
                <li>Les évaluations en cours de formation (pour les candidats hors VAE).</li>
              </ol>
            </div>
          </div>
        </div>

        {/* SECTION 3 COLONNES SYMÉTRIQUES : POSITIONNEMENT / OBJECTIF / PUBLIC */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          
          {/* Carte 1 : Positionnement */}
          <div className="flex flex-col rounded-xs overflow-hidden transition-transform duration-200 hover:-translate-y-0.5">
            <div className="bg-[#1a73b8] text-white text-center py-1.5 px-4 font-medium text-base">
              Positionnement
            </div>
            <div className="pt-3 text-sm text-[#1a56db] space-y-4 leading-relaxed">
              <p>
                L'informatique d'entreprise est si complexe et technique que les décideurs délèguent à des spécialistes, les{" "}
                <strong className="font-semibold">maîtres d'ouvrage</strong> (MOA), le soin de{" "}
                <em className="italic">communiquer</em> avec les informaticiens, et de{" "}
                <em className="italic">mener les projets</em> avec les méthodes adaptées, notamment les{" "}
                <em className="italic">méthodes agiles</em>.Les MOA prennent en compte l'
                <em className="italic">expérience utilisateur</em> et{" "}
                <em className="italic">conduisent le changement</em> éventuel qui peut impacter les utilisateurs.
              </p>
              <p>
                Enfin, ils visent à ce que le système d'information (SI){" "}
                <em className="italic">crée richesse et emploi</em>, en bouleversant les habitudes, comme le font les géants du Web et les entreprises et organisations innovantes.
              </p>
            </div>
          </div>

          {/* Carte 2 : Objectif */}
          <div className="flex flex-col rounded-xs overflow-hidden transition-transform duration-200 hover:-translate-y-0.5">
            <div className="bg-[#1a73b8] text-white text-center py-1.5 px-4 font-medium text-base">
              Objectif
            </div>
            <div className="pt-3 text-sm space-y-3 leading-relaxed">
              <p className="text-[#1a56db]">
                Savoir accompagner ou piloter des projets SI en veillant à la valeur qu'ils apportent.A l'issue de la formation, les stagiaires :
              </p>
              <ul className="list-disc list-outside ml-5 space-y-1.5 text-gray-800">
                <li>
                  seront opérationnels en <strong className="font-semibold">pilotage</strong> de projets, notamment en{" "}
                  <strong className="font-semibold">mode agile</strong>, en{" "}
                  <strong className="font-semibold">conception fonctionnelle</strong> et{" "}
                  <strong className="font-semibold">test/validation</strong> ;
                </li>
                <li>
                  sauront <strong className="font-semibold">s'adapter</strong> aux domaines fonctionnels, à leurs interlocuteurs et aux technologies ;
                </li>
                <li>
                  seront entraînés à la <strong className="font-semibold">conduite du changement</strong>.
                </li>
              </ul>
            </div>
          </div>

          {/* Carte 3 : Public */}
          <div className="flex flex-col rounded-xs overflow-hidden transition-transform duration-200 hover:-translate-y-0.5">
            <div className="bg-[#1a73b8] text-white text-center py-1.5 px-4 font-medium text-base">
              Public
            </div>
            <div className="pt-3 text-sm text-[#1a56db] leading-relaxed">
              <p>
                Public en reconversion à haut potentiel
                <br />
                (bac+4/5 ou informaticiens souhaitant se tourner vers la maîtrise d'ouvrage).Prérequis : rigueur, curiosité, facilité d'adaptation, bonne communication et sens de la gestion.
              </p>
            </div>
          </div>
        </div>

        {/* ACCORDÉON DES 5 BLOCS DE COMPÉTENCES */}
        <div
          id="blocs-competences"
          className="border border-gray-200 rounded-xs overflow-hidden bg-[#f4f5f7] shadow-2xs"
        >
          {blocsCompetences.map((bloc, index) => {
            const isOpen = openBlocId === bloc.id;
            const isEven = index % 2 === 1;

            return (
              <div
                key={bloc.id}
                className={`${index !== 0 ? "border-t border-gray-200" : ""}`}
              >
                {/* Barre d'en-tête de l'accordéon */}
                <button
                  type="button"
                  onClick={() => toggleBloc(bloc.id)}
                  aria-expanded={isOpen}
                  className={`w-full cursor-pointer flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                    isOpen
                      ? "bg-[#f4f5f7]"
                      : isEven
                      ? "bg-[#e5e7eb] hover:bg-gray-300/70"
                      : "bg-[#f4f5f7] hover:bg-gray-200/70"
                  }`}
                >
                  <span className="text-[#1a56db] font-bold text-base w-4 text-center select-none">
                    {isOpen ? "−" : "+"}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[#1a56db] hover:underline">
                    {bloc.title}
                  </span>
                </button>

                {/* Contenu dépliable fluide */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    {bloc.columns ? (
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 px-6 pt-3 pb-8 bg-[#f4f5f7]">
                        {bloc.columns.map((col) => (
                          <div key={col.heading}>
                            <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-3">
                              {col.heading}
                            </h3>
                            <ol className="list-decimal list-outside ml-5 space-y-2 text-xs sm:text-sm text-gray-700 leading-relaxed">
                              {col.items.map((item, idx) => (
                                <li key={idx}>{item}</li>
                              ))}
                            </ol>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="px-8 py-4 bg-[#f4f5f7] text-xs sm:text-sm text-gray-700 leading-relaxed">
                        {bloc.description}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* MODALE DE CANDIDATURE / TÉLÉCHARGEMENT FICHE RNCP */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl relative animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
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
                <h3 className="text-lg font-bold text-gray-900">Candidature transmise !</h3>
                <p className="text-sm text-gray-600">
                  Merci pour votre intérêt pour la formation{" "}
                  <span className="font-semibold text-[#1a56db]">
                    Spécialiste en maîtrise d'ouvrage des SI (Session du 26 octobre 2026)
                  </span>
                  . Notre équipe pédagogique vous recontactera très prochainement.
                </p>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="mt-4 px-5 py-2 bg-[#1a73b8] text-white rounded-lg text-sm font-medium cursor-pointer"
                >
                  Fermer
                </button>
              </div>
            ) : (
              <>
                <span className="inline-block px-2.5 py-0.5 text-xs font-semibold rounded-xs bg-blue-100 text-[#1a56db] mb-2">
                  Session du 26 octobre 2026 • RNCP Niveau 7
                </span>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  Candidater à la formation MOA en SI
                </h3>
                <p className="text-xs text-gray-500 mb-4">
                  Complétez ce formulaire pour déposer votre candidature ou recevoir la fiche programme complète.
                </p>

                <form onSubmit={handleFormSubmit} className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Nom & Prénom *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Sarah Dupont"
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#1a73b8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="sarah@email.com"
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#1a73b8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Téléphone *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="06 00 00 00 00"
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#1a73b8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Financement envisagé
                    </label>
                    <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#1a73b8] focus:outline-none">
                      <option>Région Île-de-France / France Travail</option>
                      <option>CPF (Compte Personnel de Formation)</option>
                      <option>Alternance / Contrat de professionnalisation</option>
                      <option>Autre / À définir avec un conseiller</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-lg bg-[#881337] hover:bg-[#9f1239] text-white font-semibold text-sm cursor-pointer transition-colors"
                  >
                    Envoyer ma candidature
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