import Layout from "../../components/Template/Layout";
import "./Home.css"

const sections = [
  {
    id: "formations-courtes", 
    title: "Formations courtes", 
    text: "Devenez spécialiste en MOA des SI (analyste fonctionnel, recetteur, chef de projet MOA, PMO, product owner...) ou développeur en 3 mois avec 6 mois d'entreprise. nos formations certifiantes sont organisées en blocs de compétences. Il est possible de suivre l'intégralité de chaque parcours, ou simplement les blocs dont vous avez besoin."
  },
  {
    id: "formations-modulaires", 
    title: "Formations modulaires", 
    text: "Développez des compétences en gestion de projet, pilotage SI, spécialisations en développement MOA, No Code et Blockchain", 
    list: [
      "Recueil et cadrage du besoin (4 jours)",
      "Test et recette d'application informatique (6 jours)",
      "Gestion et pilotage de projet (6 jours)",
      "Transformation numérique (3 jours)",
      "Base de données et SQL (6 jours)",
      "UML (4 jours)",
    ]
  },
  {
    id: "formations-reconnues-hn", 
    title: "Formations reconnues et de haut niveau", 
    text:"Nos formations sont certifiées auprès de France compétences au niveau le plus haut : niveau 7 (bac+5) pour la maîtrise d'ouvrage, et 6 (bac+4) pour le développement. Intensive, basées sur la pratique et les projets, elles vous rendent opérationneles en quelques mois (3 en centre, 6 en entreprise)."
  },
  {
    id: "financement-pec",
    title: "Financement et prise en charge",
    text: "Nos formations sont éligibles au CPF (Compte personnel de formation). Leur coût est de 8850 € HT (10 620 € TTC) et peut être pris en charge, partiellement ou totalement, par les organismes financeurs : France Travail, Conseil régional, Transipro, OPCO..."
  }
]

function scrollTo(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth"});
}

export default function Home() {
  return (
    <Layout title={"La reconversion agile en informatique d'entreprise"}>
      <section className="m-4 gap-6">
        <div className="bg-gray-100 p-4">
          <div className="grid grid-cols-4 place-items-center">
            <button type="button" onClick={() => scrollTo("formations-courtes")} className="cursor-pointer">
                <div className="flex justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-20">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  </svg>
                </div>
                <h2 className="text-center font-bold">Formations courtes</h2>
                <p className="text-center text-sm">Adaptées aux salariés, aux étudiants en recherche d'une réorientation et aux entreprises</p>
            </button>
            
            <button type="button" onClick={() => scrollTo("formations-modulaires")} className="cursor-pointer">
              <div className="flex justify-center">
                <svg className="" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-20">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
                </svg>
              </div>
              <h2 className="text-center font-bold">... et modulaires</h2>
              <p className="text-center text-sm">Gestion de projet, pilotage SI, spécialisations en développement MOA, No Code et Blockchain.</p>
            </button>

            <button type="button" onClick={() => scrollTo("formations-reconnues-hn")} className="cursor-pointer">
              <div className="flex justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-20">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
                </svg>
              </div>
              <h2 className="text-center font-bold">Financement et prise en charges</h2>
              <p className="text-center text-sm">éligible CPF & accessible via la VAE</p>
            </button>
            
            <button type="button" onClick={() => scrollTo("financement-pec")} className="cursor-pointer">
              <div className="flex justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-20">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
                </svg>
              </div>
              <h2 className="text-center font-bold">Reconnaissance</h2>
              <p className="text-center text-sm">Certifications reconnues RNCP</p>
            </button>
          </div>
        </div>
      </section>

      {sections.map(section => 
        <section key={section.id} id={section.id} className="p-4 ">
          <h2 className="my-5 text-lg text-center font-bold">{section.title}</h2>
          <p className="">{section.text}</p>
          {section.list && (
            <ul id="formations-cartes">
              Formations à la carte :
              {section.list.map(item =>
                <li key={item}>{item}</li>
              )}
            </ul>
          )}
        </section>
      )}
          
    </Layout>      
    );
}