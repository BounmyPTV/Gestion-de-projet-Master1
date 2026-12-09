import Layout from "../../components/Template/Layout";

const parcours = [
  {
    title: "Parcours Concepteur Développeur Informatique",  
    list: 
      <ul>
        <li>Développeur Java EE</li>
        <li>Analyste programmeur</li>
        <li>Ingénieur d'études</li>
      </ul>  
  },
  {
    title: "Parcours Maître d'ouvrage en SI",
    list:
      <ul>
        <li>Assistant à maîtrise d'ouvrage</li>
        <li>Consultant fonctionnel</li>
        <li>Consultant décisionnel</li>
      </ul>
  }
]

export default function Training() {
  return (
    <Layout title={"Nos formations"}>
      <section className="m-3">
        <div className="flex flex-row border border-red-500">
            {parcours.map(training =>
              <div className="basis-1/2">
                <div className="flex justify-center border border-indigo-500">
                  <div className="border border-red-500">
                    <h2 className="font-medium text-xl">{training.title}</h2>
                    <div className="flex justify-center">
                      <button className="cursor-pointer">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                          <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                        </svg>
                      </button>
                    </div>
                  </div> 
                </div>
              </div>
            )}
        </div>
      </section>
    </Layout>
  );
}