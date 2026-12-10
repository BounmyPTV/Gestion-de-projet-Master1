
import { useState } from 'react';
import Layout from '../../components/Template/Layout';
import './Approche.css';

const principles = [
  {
    number: '01',
    title: 'Asseoir des fondamentaux solides',
    description:
      'Les technologies évoluent rapidement. Pour que les compétences soient pérennes, nous les construisons sur les fondamentaux.',
    details:
      'Nous mettons les connaissances en pratique immédiatement, sur des projets qui s’étoffent progressivement. L’objectif est de développer des compétences durables et directement utilisables en entreprise.',
    icon: '🎯'
  },
  {
    number: '02',
    title: "Viser l'essentiel et la simplicité",
    description:
      'Une application simple à utiliser fait gagner du temps et de la fiabilité. Une organisation claire augmente la productivité.',
    details:
      'Nous apprenons à privilégier les solutions simples, à identifier l’essentiel et à travailler par priorités. Une architecture et un code simples sont plus faciles à maintenir et à faire évoluer.',
    icon: '💡'
  },
  {
    number: '03',
    title: "Être attentif à l'humain",
    description:
      'Nous cultivons le plaisir d’apprendre, de découvrir et de contribuer à une création collective.',
    details:
      'Nous veillons à la motivation des participants, à leurs conditions de travail et au développement de leur professionnalisme : respect des engagements et intégrité.',
    icon: '🤝'
  }
];

function PrincipleCard({ principle }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="relative flex h-full min-h-[26rem] flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white p-10 shadow-md">
      {/* Contenu de la carte */}
      <div className="flex items-center justify-between">
        <span className="text-5xl font-extrabold text-sky-200">{principle.number}</span>
        <span className="flex size-20 items-center justify-center rounded-2xl bg-sky-50 text-3xl">
          {principle.icon}
        </span>
      </div>

      <h3 className="mt-8 text-2xl text-[#134e85]">{principle.title}</h3>
      <p className="mt-4 leading-8 text-slate-500">{principle.description}</p>

      {/* mt-auto : le bouton reste en bas de chaque carte */}
      <button
        type="button"
        onClick={() => setExpanded(true)}
        aria-expanded={expanded}
        className="mt-auto flex cursor-pointer items-center gap-2 self-start pt-8 font-bold text-[#1a6aa8]"
      >
        Découvrir
        <span className="text-xl" aria-hidden="true">+</span>
      </button>

      {/* Panneau interne : couvre la carte sans changer sa taille */}
      <div
        aria-hidden={!expanded}
        className={`absolute inset-0 z-10 flex flex-col bg-white p-10 transition duration-500 ease-in-out motion-reduce:transition-none ${
          expanded
            ? "visible translate-y-0 opacity-100"
            : "invisible translate-y-full opacity-0"
        }`}
      >
        <h3 className="text-2xl text-[#134e85]">{principle.title}</h3>

        <p className="mt-4 flex-1 overflow-y-auto pr-1 leading-8 text-slate-500">
          {principle.details}
        </p>

        <button
          type="button"
          onClick={() => setExpanded(false)}
          className="mt-auto flex cursor-pointer items-center gap-2 self-start pt-6 font-bold text-[#1a6aa8]"
        >
          Réduire
          <span className="text-xl" aria-hidden="true">−</span>
        </button>
      </div>
    </article>
  );
}

export default function Approche() {
  return (
    <Layout title="Notre approche">
      <main className="approche-page">
        <div className="approche-container">

          <section className="approche-intro">
            <span className="section-label">NOTRE VISION</span>
            <h2>Préparer à un métier exigeant</h2>
            <p>
              Comprendre, expérimenter et collaborer : les clés
              d'une formation adaptée aux réalités du monde professionnel.
            </p>
          </section>

          <section className="approche-top-grid">

            <article className="approche-feature-card">
              <div className="feature-heading">
                <span className="feature-icon">🌐</span>
                <div>
                  <span className="feature-label">ENVIRONNEMENT</span>
                  <h3>Un univers complexe et évolutif</h3>
                </div>
              </div>

              <div>
                <div className="approche-illustration">
                  <img
                    className='mb-5'
                    src="/approche-schema.png"
                    alt="Facteur humain, technologies, projets et économie"
                  />
                </div>

                <div>
                  <p>
                    Les systèmes d’information (SI) sont au service de
                    <strong> l’entreprise.</strong> Ils tirent leur puissance
                    de <strong>l’informatique</strong>, sont mis en œuvre par
                    des <strong>êtres humains</strong> et influent sur eux.
                    Ils évoluent par <strong>projets</strong>, où ces trois
                    facteurs interagissent.
                  </p>

                  <p>
                    Les entreprises et organisations recherchent des
                    professionnels <strong>compétents</strong> dans les
                    <strong> technologies</strong> complexes du SI, sachant
                    travailler en <strong>équipe</strong>, par
                    <strong> projet</strong>, et attentifs au besoin du
                    commanditaire et à la <strong>valeur produite.</strong>
                  </p>
                </div>
              </div>
            </article>

            <article className="approche-feature-card agility-card">
              <div className="feature-heading">
                <span className="feature-icon">⚡</span>
                <div>
                  <span className="feature-label">MÉTHODOLOGIE</span>
                  <h3>Une approche basée sur l'agilité</h3>
                </div>
              </div>

              <p>
                Les <strong>méthodes agiles</strong> sont au cœur de nos
                formations. Elles mettent au centre la <strong>valeur
                produite</strong>, ainsi que la compétence et la motivation
                des <strong>équipes</strong>, facteur clé de leur efficacité.
              </p>

              <p>
                Elles sont employées au quotidien dès le premier jour.
                Grâce à elles, les participants ont l’habitude de changer
                régulièrement de groupe, d’écrire les
                <em> tests avant le code</em>, de produire régulièrement,
                <em> par incréments</em>, des réalisations
                <em> qui fonctionnent</em>, avec les technologies
                d’entreprise modernes : tests unitaires, gestion de version
                et outils collaboratifs.
              </p>

              <p>
                Les formations sont elles-mêmes des projets agiles,
                dont chaque étape produit une compétence directement utilisable.
              </p>

              <div className="agility-tags">
                <span>Travail en équipe</span>
                <span>Tests unitaires</span>
                <span>Projets concrets</span>
              </div>
            </article>

          </section>

          <section className="principles-section">
            <div className="principles-heading">
              <span className="section-label">NOS ENGAGEMENTS</span>
              <h2>Les principes qui nous guident</h2>
              <p>Trois piliers pour construire des compétences durables.</p>
            </div>

            <div className="grid grid-cols-1 auto-rows-fr items-stretch gap-6 md:grid-cols-3">
              {principles.map((principle) => (
                <PrincipleCard key={principle.number} principle={principle} />
              ))}
            </div>
          </section>

          <section className="approche-cta">
            <div>
              <span>APPRENDRE AUTREMENT</span>
              <h2>Construire les compétences de demain</h2>
              <p>
                Une pédagogie concrète, collaborative et tournée
                vers les besoins des entreprises.
              </p>
            </div>
            <div className="cta-decoration">CEFISI</div>
          </section>

        </div>
      </main>
    </Layout>
  );
}
