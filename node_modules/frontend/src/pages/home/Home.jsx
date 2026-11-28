import Layout from "../../components/Template/Layout";

export default function Home() {
  const advantages = [
    { id: 1, label: "Certifications reconnues RNCP" },
    { id: 2, label: "Éligible CPF & accessible via la VAE" },
    { id: 3, label: "Possibilité d'obtenir un bloc de compétences" }
  ]
  return (
    <Layout title={"La reconversion agile en informatique d'entreprise"}>
      <section className="flex flex-row m-4 gap-6">
        <div className="basis-2/3 bg-gray-200 p-4">
          <div className="">
            <h2 className="font-bold">CEFISI: le CFA aux formations courtes & modulaires</h2>
            <p>Adaptées aux salariés, aux étudiants en recherche d'une réorientation, et aux entreprises, développez vos compétences en gestion de projet, pilotage SI, spécialisations en développement MOA, No Code & Blockchain.</p>
          </div>
          <div className="">
            <h2 className="font-bold">Toutes les formations peuvent être financées ou prises en charges</h2>
              
                {advantages.map(advantage => 
                  <li className="" key={advantage.id}>
                    {advantage.label}
                  </li>
                  )
                }
              
          </div>
        </div>
        <div className="basis-1/3">Test2</div>
      </section>     
    </Layout>      
    );
}