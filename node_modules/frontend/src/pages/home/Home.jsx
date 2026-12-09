  import Layout from "../../components/Template/Layout";
  import "./Home.css"
  import { useState } from "react";

  const sections = [
    {
      title: "Intégrez en quelques mois le secteur du numérique", 
      text: "Devenez spécialiste en MOA des SI (analyste fonctionnel, recetteur, chef de projet MOA, PMO, product owner ...) ou développeur en 3 mois + 6 mois en entreprise.",
      more: "Nos étudiants trouvent rapidement un emploi attractif (taux de réussite et d'insertion moyen à 6 mois : 95% en 2021 et 79% en 2022, et salaire moyen de 38k €), et connaissent ensuite une belle évolution dans un secteur en pleine expansion, riche d'opportunités, de diversité, d'innovation et de responsabilités.",
    },
    {
      title: "Des formations reconnues et de haut niveau",
      text: "Nos formations sont certifiées auprès de France compétences au niveau le plus haut : niveau 7 (bac+5) pour la maîtrise d'ouvrage et 6 (bac+4) pour le développement.",
      more: "Intensives, basées sur la pratique et les projets, elles vous rendent opérationnels en quelques mois (3 en centre et 6 en entreprise)."
    },
    {
      title: "Des possibilités de prise en charge du financement",
      text: "Nos formations sont éligibles au CPF (compte personnel de formation). Leur coût de 8850 € HT (10 620 € TTC) peut être pris en charge, en tout ou en partie, par les organismes financeurs : France Travail, Conseil régional, Transipro, OPCO ...",
      
    },
    {
      title: "Des formations courtes à la carte",
      text: "Nos formations certifiantes sont organisées en blocs de compétences. Il est possible de suivre l'intégralité de chaque parcours, ou simplement le ou les blocs dont vous avez besoin.",
      more: 
        <ul id="formations-a-la-cartes">
          <li>Recueil et cadrage du besoin (4 jours)</li>
          <li>Test et recette d'application informatique (6 jours)</li>
          <li>Gestion de pilotage de projet (6 jours)</li>
          <li>Transformation numérique (3 jours)</li>
          <li>Base de données et SQL (6 jours)</li>
          <li>UML (4 jours)</li>
        </ul>
    },
  ]

  function Section({ title,text,more }) {
    const [isSectionOpen, setIsSectionOpen] = useState(false);

    function toggleSection() {
      setIsSectionOpen(!isSectionOpen);
    }

    return (
      <section className="my-10">
        <div className="flex flex-col bg-blue-300 rounded-xl px-3 py-6">
          <h2 className="pb-5 text-center text-lg font-bold text-blue-900">{title}</h2>
          <p>{text}</p>
          <div className="text-center">
            <button onClick={toggleSection} className="cursor-pointer justify-center">
              {isSectionOpen ? 
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
              </svg>
              : 
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3" />
              </svg>
              }</button>
          </div>
        </div>
        <div className={`overflow-hidden transition-[height,visibility] duration-500 ease-in-out rounded-b-xl bg-blue-300 px-3 ${isSectionOpen ? "flex justify-center min-h-24 mx-3 py-3" : "invisible h-0"}`}>
          <p>{more}</p>
        </div>
      </section>
    );
  }

  export default function Home() {
    return (
      <Layout title={"La reconversion agile en informatique d'entreprise"}>
        <div className="m-5">
          <div className="flex gap-4">
            <div className="basis-2/4 p-3 bg-gray-200">
              <div className="">
                <h2 className="mb-2 text-lg font-medium text-indigo-900">CEFISI : le CFA aux formations courtes et modulaires</h2>
                <p className="mb-3 text-sm text-blue-900">Adaptées aux salariés, aux étudiants en recherche d’une réorientation, et aux entreprises, développez vos compétences en gestion de projet, pilotage SI, spécialisations en développement MOA, No Code et Blockchain.</p>
              </div>
              <div>
                <h3 className="text-lg font-medium">Toutes les formations peuvent être financées ou prises en charge.</h3>
                <ul id="fpec" className="ms-5 text-sm font-medium">
                  <li>Certifications reconnues RNCP</li>
                  <li>Éligible CPF et accessible via la VAE</li>
                  <li>Possibilité d'obtenir un bloc de compétences</li>
                </ul>
              </div>
            </div>
            <div className="">
              <img src="figure-insertion-2022.png" alt="" />
            </div>
          </div>

          <div className="flex gap-4">
            <div className="bg-blue-400 basis-1/2 p-3 my-5">
              <div className="">
                <h2 className="text-lg font-medium">Démarrage des prochaines sessions :</h2>
                <p className="text-sm my-2">Deux rentrées sont programmées en 2026 pour vous former aux métiers du numérique :</p>
              </div>
              <ul className="session text-sm">
                <li>
                  <b>26/10</b> : <a href="#" className="font-medium">Spécialiste en maîtrise d'ouvrage des systèmes d'information (MOA SI)</a>
                  <ul className="innerList ms-10">
                    <li>RNCP 7, équivalent bac+5</li>  
                  </ul>  
                  </li>
              </ul>
              <ul className="session text-sm">
                <li>
                  <b>07/11</b> : <a href="#" className="font-medium">Concepteur Développeur d’Applications CDA ET CDA No Code</a>
                  <ul className="innerList ms-10">
                    <li>RNCP 6, équivalent bac+4</li>  
                  </ul>  
                </li>
              </ul>
              <ul className="session text-sm">
                <li>
                  <b>Prochainement</b> : <a href="#" className="font-medium">Chef de projet de solutions Blockchain</a>
                  <ul className="innerList ms-10">
                    <li>Contactez-nous pour plus d'informations</li>
                  </ul>  
                </li>
              </ul>
              <div className="flex justify-center mt-3">
                <button className="cursor-pointer rounded-md bg-red-500 p-2 text-white text-sm">
                  <div className="flex gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                      <path stroke-linecap="round" stroke-linejoin="round" d="m12.75 15 3-3m0 0-3-3m3 3h-7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>
                    Envoyer ma candidature
                  </div>
                </button>
              </div>
            </div>
            
            <div className="bg-gray-100 basis-1/2 p-3 my-5">
              <h2 className="text-lg font-medium text-gray-600">Parcours en alternance alliant formation et expérience en entreprise</h2>
              <h2 className="text-xl font-medium text-gray-600">Un accompagnement personnalisé pour réussir votre insertion professionnelle</h2>
              <p className="mt-2">Étudiant, salarié ou entreprise, trouvez la formation adaptée à vos besoin.<br />Donnez un nouvel élan à votre projet professionnel.</p>
              <div className="flex flex-col justify-center mt-3">
                Candidatez dès maintenant car les places sont limitées
              </div>
                <div className="flex justify-center mt-3">
                <button className="cursor-pointer rounded-md p-2 bg-green-400">
                  <div className="flex">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                      <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                    </svg>
                    Contactez-nous pour plus d'informations
                    </div>
                  </button>
                </div>
            </div>

          </div>
          
          {sections.map(section => 
            <Section key={section.title} {...section}/>
          )}

          <div className="flex justify-center gap-10">
            <div className="basis-1/4 flex justify-center">
              <img className="object-contain" src="/partenaire-france-travail.png" alt="Logo France Travail" />
            </div>
            <div className="basis-1/4 flex justify-center">
              <img className="object-contain" src="/partenaire-regionIDF.png" alt="Logo Région IDF" />
            </div>
            <div className="basis-1/4 flex justify-center">
              <img className="object-contain" src="/partenaire-yogosha.png" alt="Logo Yogosha" />
            </div>
            <div className="basis-1/4 flex justify-center">
              <img className="object-contain" src="/partenaire-afmtelethon.jpg" alt="AFMTéléthon" />
            </div>
          </div>
        </div>
      </Layout>      
      );
  }