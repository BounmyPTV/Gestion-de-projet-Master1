
import { useState } from 'react';
import './ConcepteurDeveloppeur.css';
import Layout from '../../components/Template/Layout';

const competences = [
  "Analyser les besoins et concevoir les fonctionnalités d’une application",
  "Maquetter une application et développer des interfaces utilisateur",
  "Définir l’architecture logicielle d’une application",
  "Concevoir et gérer des bases de données relationnelles, SQL et NoSQL",
  "Développer des composants métier et des fonctionnalités applicatives",
  "Préparer et réaliser les tests d’une application",
  "Préparer le déploiement et contribuer à la mise en production",
  "Participer à la gestion d’un projet informatique",
  "Travailler dans un environnement professionnel et collaboratif, notamment dans une démarche DevOps"
];

const evaluations = [
  "Évaluation pratique à travers une mise en situation professionnelle consistant en une étude de cas.",
  "Une épreuve écrite et orale sous forme de présentation.",
  "Une mise en situation professionnelle sous forme d’un projet de développement de solutions digitales.",
  "Une mise en situation professionnelle sous forme d’un projet de développement de la solution.",
  "Les évaluations en cours de formation pour les candidats hors VAE."
];

const profiles = [
  {
    number: '01',
    icon: '💻',
    title: 'Positionnement',
    paragraphs: [
      "Le développeur CDA et CDA-No-Code conçoit des applications web et mobiles avec ou sans écrire de code traditionnel. En utilisant des plateformes visuelles, il assemble des composants prédéfinis pour construire des solutions personnalisées.",
      "Sa mission inclut la conception de l’interface utilisateur, la configuration des flux de travail automatisés, l’intégration d’outils tiers et la sécurisation des données.",
      "Innovant et rigoureux, il sait accompagner ou piloter des projets SI en veillant à la valeur qu’ils apportent."
    ]
  },
  {
    number: '02',
    icon: '🎯',
    title: 'Objectif',
    paragraphs: [
      "Maîtriser les outils visuels et les méthodes agiles pour garantir des déploiements rapides et efficaces, tout en assurant une expérience utilisateur de qualité.",
      "Concevoir, configurer et optimiser des applications classiques ou sans écrire de code, grâce à des plateformes No-Code.",
      "Rendre le développement accessible tout en maximisant l’impact des projets sur l’organisation."
    ]
  },
  {
    number: '03',
    icon: '🎓',
    title: 'Public',
    paragraphs: [
      "Public en reconversion à haut potentiel.",
      "Niveau 5 ou équivalent en informatique souhaitant se tourner vers le développement No-Code.",
      "Prérequis : rigueur, curiosité, facilité d’adaptation, bonne communication et sens de la gestion."
    ]
  }
];

function CompetenceList() {
  const [showAll, setShowAll] = useState(false);
  const visibleCompetences = showAll
    ? competences
    : competences.slice(0, 5);

  return (
    <div className="nc-competence-list">
      {visibleCompetences.map((item, index) => (
        <div className="nc-competence-item" key={index}>
          <span className="nc-item-number">
            {String(index + 1).padStart(2, '0')}
          </span>
          <p>{item}</p>
          <span className="nc-item-check">✓</span>
        </div>
      ))}

      <button
        className="nc-show-more"
        onClick={() => setShowAll(!showAll)}
        aria-expanded={showAll}
      >
        {showAll ? 'Voir moins' : `Voir les ${competences.length - 5} autres compétences`}
        <span>{showAll ? '−' : '+'}</span>
      </button>
    </div>
  );
}

function EvaluationList() {

  return (
    <div className="nc-evaluation-list">
      {evaluations.map((item, index) => (
        <button
          key={index}
          className={`nc-evaluation-item`}
        >
          <span className="nc-evaluation-number">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="nc-evaluation-text">{item}</span>
          <span className="nc-evaluation-plus">
            ✓
          </span>
        </button>
      ))}
    </div>
  );
}

function ProfileCards() {
  const [expanded, setExpanded] = useState(null);

  return (
    <div className="grid grid-cols-1 auto-rows-fr items-stretch gap-6 md:grid-cols-3">
      {profiles.map((profile) => {
        const isOpen = expanded === profile.number;

        return (
          <article
            key={profile.number}
            className="relative flex min-h-[28rem] flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white p-10 shadow-md"
          >
            {/* Contenu de la carte */}
            <div className="flex items-center justify-between">
              <span className="text-5xl font-extrabold text-sky-200">{profile.number}</span>
              <span className="flex size-20 items-center justify-center rounded-2xl bg-sky-50 text-3xl">
                {profile.icon}
              </span>
            </div>

            <h3 className="mt-8 text-2xl text-[#134e85]">{profile.title}</h3>
            <p className="mt-4 leading-8 text-slate-500">{profile.paragraphs[0]}</p>

            {/* mt-auto : le bouton reste en bas de chaque carte */}
            <button
              type="button"
              onClick={() => setExpanded(profile.number)}
              aria-expanded={isOpen}
              className="mt-auto flex cursor-pointer items-center gap-2 self-start pt-8 font-bold text-[#1a6aa8]"
            >
              En savoir plus
              <span className="text-xl" aria-hidden="true">+</span>
            </button>

            {/* Panneau interne : couvre la carte sans changer sa taille */}
            <div
              aria-hidden={!isOpen}
              className={`absolute inset-0 z-10 flex flex-col bg-white p-10 transition duration-500 ease-in-out motion-reduce:transition-none ${
                isOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible translate-y-full opacity-0"
              }`}
            >
              <h3 className="text-2xl text-[#134e85]">{profile.title}</h3>

              <div className="mt-4 flex-1 space-y-4 overflow-y-auto pr-1 leading-8 text-slate-500">
                {profile.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setExpanded(null)}
                className="mt-auto flex cursor-pointer items-center gap-2 self-start pt-6 font-bold text-[#1a6aa8]"
              >
                Voir moins
                <span className="text-xl" aria-hidden="true">−</span>
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default function NoCode() {
  return (
    <Layout title="Concepteur Développeur d'applications">
      <main className="nc-page">
        <div className="nc-container">

          {/* Présentation */}
          <div className="flex items-center justify-between gap-8 rounded-3xl border border-gray-200 bg-white px-12 py-10 mb-7 shadow-md">
            <div>
              <div className="flex flex-wrap gap-3">
                <span className="rounded-full border border-blue-200 bg-blue-50 px-4 py-1 text-sm font-medium text-blue-700">
                  Découvrir la formation
                </span>
              </div>

              <h2 className="mt-4 text-4xl font-bold text-gray-900">
                Concepteur Développeur d’Applications et CDA-No-Code
              </h2>

              <p className="mt-3 max-w-3xl text-lg leading-8 text-gray-700">
                Un parcours en double certification pour développer des compétences
                techniques et découvrir les outils de conception d’applications No-Code.
              </p>
            </div>

            {/* Cartes de droite */}
            <div className="flex shrink-0 flex-col gap-4">
              <div className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-gray-100 px-8 py-5">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-10 text-blue-600">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
                <div>
                  <p className="whitespace-nowrap font-bold text-gray-900">1 192 h</p>
                  <p className="text-sm text-gray-500">Durée de formation</p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-gray-100 px-8 py-5">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-10 text-blue-600">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
                </svg>
                <div>
                  <p className="whitespace-nowrap font-bold text-gray-900">Double</p>
                  <p className="text-sm text-gray-500">Certification</p>
                </div>
              </div>
            </div>
          </div>

          {/* Session */}
          <div className="flex items-center justify-between gap-6 rounded-2xl border-l-4 border-purple-700 bg-gray-100 px-8 py-10 mb-10 shadow-md">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1 text-sm font-semibold text-purple-700">
                <span className="size-2.5 rounded-full bg-purple-400" />
                Information et candidature
              </span>

              <h2 className="mt-4 text-2xl font-medium text-purple-700">
                Construisez votre avenir dans le numérique
              </h2>

              <p className="mt-3 text-gray-600">
                Contactez notre équipe pour connaître les prochaines sessions, les
                modalités d'admission et les possibilités de financement.
              </p>
            </div>

            <button
              type="button"
              className="flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-[#8a1538] px-6 py-3 font-semibold text-white shadow-md transition hover:brightness-110"
            >
              Postuler
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </button>
          </div>
          {/* Activités */}
          <section className="nc-activities-section">
            <div className="nc-section-heading">
              <span className="nc-section-label">
                COMPÉTENCES PROFESSIONNELLES
              </span>
              <h2>Les compétences développées</h2>
              <p>
                Une formation pour apprendre à concevoir, développer,
                tester et déployer des applications informatiques.
              </p>
            </div>

            <div className="nc-activity-layout">
              <div className="nc-activity-intro">
                <div className="nc-activity-icon">🚀</div>
                <h3>De l'idée à l'application</h3>
                <p>
                  Les participants développent leurs compétences
                  dans la conception, le développement et la gestion
                  de projets informatiques.
                </p>

                <div className="nc-activity-count">
                  <strong>09</strong>
                  <span>compétences principales</span>
                </div>
              </div>

              <CompetenceList />
            </div>
          </section>

          {/* Évaluation */}
          <section className="nc-evaluation-section">
            <div className="nc-section-heading">
              <span className="nc-section-label">
                VALIDATION DES COMPÉTENCES
              </span>
              <h2>Les modalités d'évaluation</h2>
              <p>
                Découvrez les différentes modalités utilisées
                pour évaluer les compétences acquises.
              </p>
            </div>

            <EvaluationList />
          </section>

          {/* Double certification */}
          <section className="nc-certification">
            <div className="nc-certification-icon">🏅</div>
            <div className="nc-certification-content">
              <span className="nc-section-label">UN PARCOURS COMPLET</span>
              <h2>Un parcours en double certification</h2>
              <p>
                Dans le cadre de ce parcours, les participants pourront
                bénéficier d’un <strong>double diplôme / double certification</strong>,
                permettant de valoriser à la fois leurs compétences techniques
                en développement d’applications et leur spécialisation No-Code.
              </p>
            </div>
          </section>

          {/* Profil */}
          <section className="nc-profile-section">
            <div className="nc-section-heading">
              <span className="nc-section-label">VOTRE PARCOURS</span>
              <h2>À qui s'adresse cette formation ?</h2>
              <p>
                Découvrez le positionnement, les objectifs et le public visé.
              </p>
            </div>

            <ProfileCards />
          </section>
        </div>
      </main>
    </Layout>
  );
}
