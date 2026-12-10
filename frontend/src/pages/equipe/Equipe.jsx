import { useState } from "react";
import Layout from "../../components/Template/Layout";

const equipe = [
  {
    nom: "Manon Oubekkou",
    role: "Cofondatrice du CEFISI",
    photo: "/equipe/equipe-manon-oubekkou.png",
    bio: "Titulaire d’un master MIAGE, elle a été durant 5 ans directrice des études du master MIAGE de Paris Descartes, puis d’une école privée où elle gérait plus de 30 formations.",
    details: "Elle a plus de 9 ans d’expérience en projets informatiques.",
  },
  {
    nom: "Michel Plasse",
    role: "Cofondateur du CEFISI",
    photo: "/equipe/equipe-michel-plasse.png",
    bio: "Formateur et coach, il a aidé des centaines de personnes à se reconvertir en informatique d’entreprise. Titulaire d’un master en mathématiques et d’un mastère en génie logiciel.",
    details: "Plus de 25 ans d’expérience en projets informatiques. Il enseigne en écoles d’ingénieurs et à l’université.",
  },
  {
    nom: "Christophe Gnaho",
    role: "Enseignant-chercheur",
    photo: "/equipe/equipe-christophe-gnaho.png",
    bio: "Enseignant chercheur à l’université Paris Descartes, il y a codirigé puis dirigé le master MIAGE durant 7 ans.",
    details: "Il a mis en place le C2I métiers de l’ingénieur et la plate-forme orthodidacte. Il a également fondé une start-up qu’il a dirigée pendant 8 ans.",
  },
  {
    nom: "Yassir Kazar",
    role: "PDG de Yogosha",
    photo: "/equipe/equipe-yassir-kazar.png",
    bio: "PDG et cofondateur de la start-up Yogosha, plate-forme de détection de failles de sécurité. Titulaire d’un master MIAGE.",
    details: "Plus de 10 ans d’expérience en sécurité, décisionnel et développement. Il a créé plusieurs start-up, intervient dans des conférences internationales et a obtenu plusieurs prix et certifications.",
  },
  {
    nom: "Richard François",
    role: "Architecte logiciel",
    photo: "/equipe/equipe-richard-francois.png",
    bio: "Architecte logiciel, titulaire d’un master MIAGE et du titre concepteur-architecte du CNAM, il mène depuis plus de 17 ans des projets d’architecture et de développement, notamment en Java EE.",
    details: "Il s’intéresse en particulier aux problématiques de performance et de sécurité.",
  },
  {
    nom: "Romain Barcelo",
    role: "Business unit director",
    photo: "/equipe/equipe-romain-barcelo.png",
    bio: "Business unit director en charge des activités d’ingénierie IT pour une grande entreprise de service française, il dispose d’une solide expérience dans le management et la conduite du changement organisationnel.",
    details: "Diplômé d’un master 2, il enseigne depuis plusieurs années en écoles d’ingénieurs et à l’université. Son objectif : accompagner les étudiants dans l’atteinte de leurs projets professionnels.",
  },
  {
    nom: "Jean-François Bonnet",
    role: "PDG de So-Innov",
    photo: "/equipe/equipe-jean-francois-bonnet.png",
    bio: "Il accompagne depuis plus de 20 ans l’innovation dans les technologies et les usages. Docteur en intelligence artificielle et ingénieur en électronique, il a lancé en 2006 Innolam, un réseau de start-up innovantes qu’il codirige.",
    details: "Il enseigne en écoles d’ingénieurs et à l’université. Il est PDG de la société de conseil So-Innov.",
  },
];

function MembreCard({ nom, role, photo, bio, details }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-2xl motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {/* Photo avec nom en surimpression */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={photo}
          alt={`Portrait de ${nom}`}
          className="size-full object-cover object-top transition duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur">
            {role}
          </span>
          <h3 className="mt-2 text-2xl font-semibold text-white">{nom}</h3>
        </div>
      </div>

      {/* Texte court + bouton, alignés en bas */}
      <div className="flex flex-1 flex-col p-6">
        <p className="line-clamp-4 text-sm leading-7 text-slate-600">{bio}</p>

        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-expanded={isOpen}
          className="mt-auto flex cursor-pointer items-center gap-2 self-start pt-5 text-sm font-semibold text-indigo-600 transition hover:text-indigo-800"
        >
          En savoir plus
          <span aria-hidden="true">+</span>
        </button>
      </div>

      {/* Panneau interne : couvre la carte sans changer sa taille */}
      <div
        aria-hidden={!isOpen}
        className={`absolute inset-0 z-10 flex flex-col bg-white/95 p-6 backdrop-blur transition duration-500 ease-in-out motion-reduce:transition-none ${
          isOpen ? "visible translate-y-0 opacity-100" : "invisible translate-y-full opacity-0"
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold text-[#134e85]">{nom}</h3>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Fermer"
            className="shrink-0 cursor-pointer rounded-full p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="size-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Défilement interne si le texte est long */}
        <div className="mt-4 flex-1 overflow-y-auto pr-1 text-sm leading-7 text-slate-700">
          <p>{bio}</p>
          <p className="mt-3">{details}</p>
        </div>
      </div>
    </article>
  );
}

export default function Equipe() {
  return (
    <Layout title="Notre équipe">
      {/* Bandeau */}
      <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-indigo-500">
            Des professionnels des SI et de la formation, qui collaborent depuis des
            années et accordent la même importance à l’humain et au professionnalisme.
          </p>

      {/* Grille */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 items-start gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {equipe.map((membre) => (
            <MembreCard key={membre.nom} {...membre} />
          ))}
        </div>
      </section>
    </Layout>
  );
}