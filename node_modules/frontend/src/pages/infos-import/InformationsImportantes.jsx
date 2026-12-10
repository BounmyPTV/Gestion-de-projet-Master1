import { useState } from "react";
import Layout from "../../components/Template/Layout";

const points = [
  { emoji: "📅", titre: "Prochaines sessions", texte: "Rentrées programmées en 2026. Les places sont limitées : candidatez dès maintenant." },
  { emoji: "💶", titre: "Tarif et financement", texte: "8 850 € HT (10 620 € TTC), pouvant être pris en charge par le CPF, France Travail, la Région, les OPCO…" },
  { emoji: "🎓", titre: "Rythme", texte: "3 mois en centre puis 6 mois en entreprise, en alternance." },
  { emoji: "♿", titre: "Accessibilité", texte: "Nos formations sont accessibles aux personnes en situation de handicap. Contactez notre référent handicap." },
];

const indicateurs = [
  { valeur: "95 %", libelle: "Réussite et insertion à 6 mois (2021)" },
  { valeur: "79 %", libelle: "Réussite et insertion à 6 mois (2022)" },
  { valeur: "38 k€", libelle: "Salaire moyen" },
];

const documents = [
  { nom: "Livret d’accueil", href: "/docs/livret-accueil.pdf" },
  { nom: "Règlement intérieur", href: "/docs/reglement-interieur.pdf" },
  { nom: "Conditions générales de vente", href: "/docs/cgv.pdf" },
  { nom: "Politique de confidentialité", href: "/politique-de-confidentialite" },
];

const faq = [
  { q: "Comment candidater ?", r: "Envoyez votre candidature via la page Contact, puis participez à un entretien et à une réunion d’information." },
  { q: "Ma formation peut-elle être financée ?", r: "Oui, elle est éligible au CPF et peut être prise en charge par France Travail, la Région, les OPCO ou Transitions Pro." },
  { q: "Faut-il un diplôme en informatique ?", r: "Les prérequis varient selon la formation. Consultez la fiche de chaque parcours ou contactez-nous." },
];

function Question({ q, r }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left font-semibold text-[#134e85]"
      >
        {q}
        <span className="text-xl" aria-hidden="true">{isOpen ? "−" : "+"}</span>
      </button>

      <div
        className={`grid transition-[grid-template-rows,visibility] duration-500 ease-in-out motion-reduce:transition-none ${
          isOpen ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-4 leading-7 text-slate-500">{r}</p>
        </div>
      </div>
    </div>
  );
}

export default function InformationsImportantes() {
  return (
    <Layout title="Informations importantes">
      <main className="mx-auto max-w-6xl space-y-10 px-6 py-10">
        <header className="rounded-3xl border border-gray-200 bg-white px-12 py-10 shadow-md">
          <span className="rounded-full border border-blue-200 bg-blue-50 px-4 py-1 text-sm font-medium text-blue-700">
            À savoir avant de candidater
          </span>
          <h1 className="mt-4 text-4xl font-bold text-gray-900">Informations importantes</h1>
          <p className="mt-3 max-w-3xl text-lg leading-8 text-gray-700">
            L’essentiel sur les sessions, le financement, l’accessibilité et nos résultats.
          </p>
        </header>

        <section className="grid grid-cols-1 auto-rows-fr gap-6 sm:grid-cols-2">
          {points.map(({ emoji, titre, texte }) => (
            <article key={titre} className="flex h-full flex-col rounded-3xl border border-gray-200 bg-white p-8 shadow-md">
              <span className="flex size-14 items-center justify-center rounded-2xl bg-sky-50 text-2xl">{emoji}</span>
              <h2 className="mt-4 text-2xl text-[#134e85]">{titre}</h2>
              <p className="mt-2 leading-7 text-slate-500">{texte}</p>
            </article>
          ))}
        </section>

        <section>
          <h2 className="mb-4 text-2xl text-[#134e85]">Nos résultats</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {indicateurs.map(({ valeur, libelle }) => (
              <div key={libelle} className="rounded-3xl border border-gray-200 bg-gray-100 p-8 text-center shadow-md">
                <p className="text-5xl font-extrabold text-sky-300">{valeur}</p>
                <p className="mt-2 text-sm text-slate-500">{libelle}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-2xl text-[#134e85]">Documents</h2>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {documents.map(({ nom, href }) => (
              <li key={nom}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-gray-200 bg-white px-6 py-4 font-medium text-[#134e85] shadow-sm transition hover:bg-sky-50"
                >
                  {nom}
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="mb-4 text-2xl text-[#134e85]">Questions fréquentes</h2>
          <div className="space-y-3">
            {faq.map((item) => <Question key={item.q} {...item} />)}
          </div>
        </section>
      </main>
    </Layout>
  );
}