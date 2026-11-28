import './Layout.css';

export default function Layout({ children }) {
  return (
    <>
      <header>
        <div className="flex mt-7 ms-7 p-2 gap-5">
          <button>ICON</button>
          <input className="border-1 border-gray-500 rounded-lg" type="search" placeholder="Rechercher..."/>
        </div>
        <div className="flex justify-center py-6 my-7 text-white bg-slate-400">LA RECONVERSION AGILE EN INFORMATIQUE D'ENTREPRISE</div>
      </header>
      {children}
      <footer className="bg-gray-50">
        <div className="flex flex-row justify-center pt-6 pb-10">
          <div className="basis-1/4 w-10">
            <h3 className="font-bold mb-2">Nos formations</h3>
            <p className="font-light text-indigo-800">Intensives et de haut niveau, nos formations s'adressent à des candidats à fort potentiel, alliant esprit logique, vigueur, engagement, expérience de l'entreprise et aptitude au travail en équipe.</p>
          </div>
          <div className="basis-1/4 w-30">
            <h3 className="font-bold">Nos réseaux</h3>
            <ul>
              <li className="my-2 font-light"><a className="text-indigo-800" href="#">Connexion</a></li>
              <li className="my-2 font-light"><a className="text-indigo-800" href="#">Facebook</a></li>
              <li className="my-2 font-light"><a className="text-indigo-800" href="#">LinkedIn</a></li>
              <li className="my-2 font-light"><a className="text-indigo-800" href="#">Chef de projet Blockchain</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );

}