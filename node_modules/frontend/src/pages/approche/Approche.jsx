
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
    <article className={`approche-principle-card ${expanded ? 'is-expanded' : ''}`}>
      <div className="principle-top">
        <span className="principle-number">{principle.number}</span>
        <span className="principle-icon">{principle.icon}</span>
      </div>

      <h3>{principle.title}</h3>
      <p>{principle.description}</p>

      {expanded && (
        <div className="principle-details">
          {principle.details}
        </div>
      )}

      <button
        className="principle-button"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
      >
        {expanded ? 'Réduire' : 'Découvrir'}
        <span>{expanded ? '−' : '+'}</span>
      </button>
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

            <div className="approche-bottom-grid">
              {principles.map((principle) => (
                <PrincipleCard
                  key={principle.number}
                  principle={principle}
                />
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
