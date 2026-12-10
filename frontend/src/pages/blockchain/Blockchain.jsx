
import { useState } from 'react';
import Layout from '../../components/Template/Layout';
import './Blockchain.css';

const activites = [
  "Cartographie de l’environnement technologique du client",
  "Analyse des impacts sur le client des développements blockchain envisagés",
  "Veille technologique adaptée au contexte du client",
  "Conception de frameworks en blockchain",
  "Conception de bases de données décentralisées",
  "Élaboration de smart contracts sur blockchains privées ou publiques",
  "Développement de contenus web utilisant les technologies blockchain",
  "Renforcement de la sécurité des données grâce aux technologies blockchain",
  "Réalisation des tests de déploiement",
  "Configuration de l’environnement de production",
  "Configuration des interfaces utilisateurs",
  "Réalisation des évaluations post-projet",
  "Participation au cadrage des projets",
  "Évaluation des risques des solutions blockchain envisagées",
  "Participation aux actions de communication en lien avec le projet blockchain"
];

const evaluations = [
  "Mises en situation professionnelle sous forme d’étude de cas, de cas pratique ou de projet",
  "Épreuve écrite et orale sous forme de présentation portant sur les activités de la veille technologique",
  "Épreuve sur machine consistant à écrire du code en suivant plusieurs étapes en fonction de la technologie blockchain choisie, privée ou publique, en répondant à des besoins fonctionnels",
  "Épreuve transverse : mémoire de projet de fin d’études",
  "Les évaluations en cours de formation (pour les candidats hors VAE)."
];

const profiles = [
  {
    number: '01',
    icon: '👨‍💻',
    title: 'Positionnement',
    text: [
      "Le développeur Blockchain est un expert en technologies décentralisées qui conçoit, programme et maintient des applications basées sur la blockchain. Son travail consiste à créer des smart contracts, des chaînes de blocs sécurisées et à assurer l’intégrité des transactions sur ces réseaux.",
      "En plus de maîtriser les langages de programmation spécifiques à la blockchain, il doit comprendre les protocoles de consensus, la cryptographie et les enjeux liés à la scalabilité.",
      "Innovant et rigoureux, il travaille souvent en mode agile, en collaboration avec les équipes techniques et les décideurs."
    ]
  },
  {
    number: '02',
    icon: '🎯',
    title: 'Objectif',
    text: [
      "Savoir accompagner ou piloter des projets SI en veillant à la valeur qu’ils apportent.",
      "Concevoir, coder et créer des outils ainsi que des applications qui utilisent la technologie blockchain ou qui sont en relation avec celle-ci.",
      "S’adapter aux domaines fonctionnels, aux interlocuteurs et aux technologies.",
      "Être entraîné à la conduite du changement."
    ]
  },
  {
    number: '03',
    icon: '🎓',
    title: 'Public',
    text: [
      "Public en reconversion à haut potentiel.",
      "Niveau 6 ou équivalent en informatique souhaitant se tourner vers le développement Blockchain.",
      "Prérequis : rigueur, curiosité, facilité d’adaptation, bonne communication et sens de la gestion."
    ]
  }
];

function ActivityList() {
  const [showAll, setShowAll] = useState(false);
  const visibleActivities = showAll ? activites : activites.slice(0, 6);

  return (
    <div className="bc-activity-list">
      {visibleActivities.map((item, index) => (
        <div className="bc-activity-item" key={index}>
          <span className="bc-activity-number">
            {String(index + 1).padStart(2, '0')}
          </span>
          <p>{item}</p>
          <span className="bc-check">✓</span>
        </div>
      ))}

      <button
        className="bc-show-more"
        onClick={() => setShowAll(!showAll)}
        aria-expanded={showAll}
      >
        {showAll ? 'Voir moins' : `Voir les ${activites.length - 6} autres activités`}
        <span>{showAll ? '−' : '+'}</span>
      </button>
    </div>
  );
}

function EvaluationList() {
  return (
    <div className="bc-evaluation-list">
      {evaluations.map((item, index) => (
        <div
          className={`bc-evaluation-item `}
          key={index}
        >
          <span className="bc-evaluation-number">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="bc-evaluation-text">{item}</span>
          <span className="bc-evaluation-plus">
            ✓
          </span>
        </div>
      ))}
    </div>
  );
}

export default function Blockchain() {
  return (
    <Layout title="Chef de projet Blockchain">
      <main className="bc-page">
        <div className="bc-container">

          {/* Présentation */}
          <div className="flex items-center justify-between gap-8 rounded-3xl border border-gray-200 bg-white px-12 py-10 mb-7 shadow-md">
            <div>
              {/* Pastille (ancien libellé « DÉCOUVRIR LA FORMATION ») */}
              <div className="flex flex-wrap gap-3">
                <span className="rounded-full border border-blue-200 bg-blue-50 px-4 py-1 text-sm font-medium text-blue-700">
                  Découvrir la formation
                </span>
              </div>

              <h2 className="mt-4 text-4xl font-bold text-gray-900">
                Chef de projet en solutions Blockchain
              </h2>

              <p className="mt-3 max-w-3xl text-lg leading-8 text-gray-700">
                Une formation orientée vers la conception, le développement et la gestion
                de projets utilisant les technologies Blockchain.
              </p>
            </div>

            {/* Carte de droite, style « fiche » grise */}
            <div className="flex shrink-0 items-center gap-4 rounded-2xl border border-gray-200 bg-gray-100 px-8 py-6">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-10 text-blue-600">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
              </svg>
              <div>
                <p className="whitespace-nowrap font-bold text-gray-900">RNCP Niveau 6</p>
                <p className="text-sm text-gray-500">Titre RNCP</p>
              </div>
            </div>
          </div>

          {/* Session */}
          <div className="flex items-center justify-between gap-6 rounded-2xl border-l-4 border-purple-700 bg-gray-100 px-8 py-10 mb-10 shadow-md">
            <div>
              {/* Pastille (ancien libellé « INFORMATION FORMATION ») */}
              <span className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1 text-sm font-semibold text-purple-700">
                <span className="size-2.5 rounded-full bg-purple-400" />
                Information formation
              </span>

              <h2 className="mt-4 text-2xl font-medium text-purple-700">
                Construisez votre avenir dans la Blockchain
              </h2>

              <p className="mt-3 text-gray-600">
                Contactez notre équipe pour obtenir des informations sur les prochaines
                sessions et les modalités de candidature.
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
          <section className="bc-activities-section">
            <div className="bc-section-heading">
              <span className="bc-section-label">COMPÉTENCES PROFESSIONNELLES</span>
              <h2>Les activités de la certification</h2>
              <p>
                Découvrez les différentes missions et compétences
                couvertes par la certification.
              </p>
            </div>

            <div className="bc-activity-layout">
              <div className="bc-activity-intro">
                <div className="bc-activity-symbol">⛓</div>
                <h3>De la conception au déploiement</h3>
                <p>
                  Le chef de projet Blockchain intervient à différentes
                  étapes d'un projet : analyse, conception, développement,
                  sécurisation et mise en production.
                </p>
                <div className="bc-activity-count">
                  <strong>15</strong>
                  <span>activités professionnelles</span>
                </div>
              </div>

              <ActivityList />
            </div>
          </section>

          {/* Evaluation */}
          <section className="bc-evaluation-section">
            <div className="bc-section-heading">
              <span className="bc-section-label">VALIDATION DES COMPÉTENCES</span>
              <h2>Comment se déroule l'évaluation ?</h2>
              <p>
                Les compétences sont évaluées à travers plusieurs modalités.
                Sélectionnez une épreuve pour la consulter.
              </p>
            </div>

            <EvaluationList />
          </section>

          {/* Profils */}
          <section className="bc-profile-section">
            <div className="bc-section-heading">
              <span className="bc-section-label">VOTRE PARCOURS</span>
              <h2>À qui s'adresse cette formation ?</h2>
              <p>
                Découvrez le positionnement, les objectifs et le public visé.
              </p>
            </div>

            <div className="bc-profile-grid">
              {profiles.map((profile) => (
                <article className="bc-profile-card" key={profile.number}>
                  <div className="bc-profile-top">
                    <span className="bc-profile-number">{profile.number}</span>
                    <span className="bc-profile-icon">{profile.icon}</span>
                  </div>

                  <h3>{profile.title}</h3>

                  {profile.text.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
    </Layout>
  );
}
