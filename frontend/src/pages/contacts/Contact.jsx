import { useState } from "react";
import Layout from "../../components/Template/Layout";

const coordonnees = [
  {
    label: "Adresse",
    valeur: "CEFISI – 1 voie Félix Eboué – 94000 Créteil",
    href: "https://www.google.com/maps/search/?api=1&query=1+voie+Félix+Eboué+94000+Créteil",
    iconePath: "M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z",
  },
  {
    label: "Téléphone",
    valeur: "01 48 98 94 82",
    href: "tel:+33148989482",
    iconePath: "M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z",
  },
  {
    label: "WhatsApp",
    valeur: "06 51 14 85 32",
    href: "https://wa.me/33651148532",
    iconePath: "M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 0 1 1.037-.443 48.282 48.282 0 0 0 5.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z",
  },
  {
    label: "Courriel",
    valeur: "contact@www.cefisi.com",
    href: "mailto:contact@www.cefisi.com",
    iconePath: "M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75",
  },
];

const acces = [
  { titre: "En voiture", emoji: "🚗", lignes: ["Au pied de l’A4/A86."] },
  {
    titre: "En transports en commun",
    emoji: "🚇",
    lignes: [
      "M° Créteil L’Échat (ligne 8) : sortir à gauche (côté Hôpital Henri Mondor), monter sur le parvis (tout en haut) et aller en direction de la CAF. Nous sommes dans le bâtiment en face (4′ à pied du métro).",
      "Bus 172 : Bourg-la-Reine RER / Créteil – L’Échat.",
      "Bus 181 : École vétérinaire de Maisons-Alfort / Créteil – Gaîté.",
    ],
  },
];

const champ =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-200";

export default function Contact() {
  const [form, setForm] = useState({ nom: "", email: "", objet: "", message: "" });
  const [envoye, setEnvoye] = useState(false);

  function onChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function onSubmit(e) {
    e.preventDefault();
    // TODO : envoyer `form` à votre back end (ex. POST /api/contact)
    setEnvoye(true);
  }

  return (
    <Layout title="Contactez-nous">
      <main className="mx-auto max-w-6xl space-y-8 px-6 py-10">
        {/* En-tête */}
        <header className="rounded-3xl border border-gray-200 bg-white px-12 py-10 shadow-md">
          <span className="rounded-full border border-blue-200 bg-blue-50 px-4 py-1 text-sm font-medium text-blue-700">
            Contact et plan d’accès
          </span>
          <h1 className="mt-4 text-4xl font-bold text-gray-900">Contactez-nous</h1>
          <p className="mt-3 max-w-3xl text-lg leading-8 text-gray-700">
            Une question sur nos formations, les modalités d’admission ou le
            financement ? Notre équipe vous répond.
          </p>
        </header>

        {/* Coordonnées */}
        <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {coordonnees.map(({ label, valeur, href, iconePath }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="flex flex-col rounded-3xl border border-gray-200 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <span className="flex size-14 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-7">
                  <path strokeLinecap="round" strokeLinejoin="round" d={iconePath} />
                </svg>
              </span>
              <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-sky-500">{label}</p>
              <p className="mt-1 break-words font-medium text-[#134e85]">{valeur}</p>
            </a>
          ))}
        </section>

        {/* Plan d'accès */}
        <section className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            {acces.map(({ titre, emoji, lignes }) => (
              <article key={titre} className="rounded-3xl border border-gray-200 bg-white p-8 shadow-md">
                <div className="flex items-center gap-4">
                  <span className="flex size-14 items-center justify-center rounded-2xl bg-sky-50 text-2xl">{emoji}</span>
                  <h2 className="text-2xl text-[#134e85]">{titre}</h2>
                </div>
                <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-500">
                  {lignes.map((l) => <li key={l}>{l}</li>)}
                </ul>
              </article>
            ))}
          </div>

          <div className="min-h-80 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-md">
            <iframe
              title="Plan d’accès au CEFISI, 1 voie Félix Eboué, Créteil"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2628.149932641904!2d2.448753915927817!3d48.79811701290224!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e67334a4216255%3A0x40f842d76e25cd3!2zMSBWb2llIEbDqWxpeCBFYm91w6ksIDk0MDAwIENyw6l0ZWls!5e0!3m2!1sfr!2sfr!4v1519582594105"
              loading="lazy"
              className="size-full min-h-80 border-0"
            />
          </div>
        </section>

        {/* Réunion d'information */}
        <section className="flex flex-col items-start justify-between gap-6 rounded-2xl border-l-4 border-purple-700 bg-gray-100 px-8 py-10 shadow-md md:flex-row md:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1 text-sm font-semibold text-purple-700">
              <span className="size-2.5 rounded-full bg-purple-400" />
              Nous rencontrer
            </span>
            <h2 className="mt-4 text-2xl font-medium text-purple-700">
              Inscrivez-vous à la prochaine réunion d’information
            </h2>
            <p className="mt-3 text-gray-600">
              Venez échanger avec l’équipe sur les formations, le financement et les débouchés.
            </p>
          </div>

          <a
            href="https://www.cefisi.com/poste/cefisi-cefisi-1-voie-felix-eboue-94000-38-formation-specialiste-en-maitrise-douvrage-des-si/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex shrink-0 items-center gap-2 rounded-xl bg-[#8a1538] px-6 py-3 font-semibold text-white shadow-md transition hover:brightness-110"
          >
            Je m’inscris
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </section>

        {/* Formulaire */}
        <section className="rounded-3xl border border-gray-200 bg-white p-10 shadow-md">
          <h2 className="text-2xl text-[#134e85]">Envoyez-nous un message</h2>

          {envoye ? (
            <p role="status" className="mt-6 rounded-2xl bg-sky-50 p-6 text-[#134e85]">
              Merci {form.nom}, votre message a bien été pris en compte. Nous vous répondrons rapidement.
            </p>
          ) : (
            <form onSubmit={onSubmit} className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              <label className="block">
                <span className="mb-1 block text-sm font-medium text-gray-700">Votre nom *</span>
                <input name="nom" value={form.nom} onChange={onChange} required autoComplete="name" className={champ} />
              </label>

              <label className="block">
                <span className="mb-1 block text-sm font-medium text-gray-700">Votre adresse de messagerie *</span>
                <input type="email" name="email" value={form.email} onChange={onChange} required autoComplete="email" className={champ} />
              </label>

              <label className="block md:col-span-2">
                <span className="mb-1 block text-sm font-medium text-gray-700">Objet</span>
                <input name="objet" value={form.objet} onChange={onChange} className={champ} />
              </label>

              <label className="block md:col-span-2">
                <span className="mb-1 block text-sm font-medium text-gray-700">Votre message</span>
                <textarea name="message" value={form.message} onChange={onChange} rows={6} className={champ} />
              </label>

              <div className="flex flex-col items-start justify-between gap-4 md:col-span-2 md:flex-row md:items-center">
                <a href="/politique-de-confidentialite" className="text-sm text-sky-600 underline underline-offset-4">
                  Consulter notre politique de confidentialité
                </a>
                <button
                  type="submit"
                  className="cursor-pointer rounded-xl bg-[#8a1538] px-8 py-3 font-semibold text-white shadow-md transition hover:brightness-110"
                >
                  Envoyer
                </button>
              </div>
            </form>
          )}
        </section>
      </main>
    </Layout>
  );
}