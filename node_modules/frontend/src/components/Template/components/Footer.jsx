export default function Footer() {
  const socialNetworks = [
    /* ! COMPLETER AVEC LES LIENS DES AUTRES PAGES ! */
    {label: 'Connexion', href:"#"},
    {label: 'Facebook', href:"#"},
    {label: 'LinkedIn', href:"#"},
    {label: 'Chef de projet Blockchain', href:"#"},
  ];
  return (
    <footer className="bg-gray-50">
      <div className="flex flex-row justify-center pt-6 pb-10 gap-9">
        <div className="basis-1/4">
          <h3 className="font-bold mb-2">Nos formations</h3>
          <p className="font-light text-indigo-800">Intensives et de haut niveau, nos formations s'adressent à des candidats à fort potentiel, alliant esprit logique, vigueur, engagement, expérience de l'entreprise et aptitude au travail en équipe.</p>
        </div>
        <div className="basis-1/4">
          <h3 className="font-bold">Nos réseaux</h3>
          <ul>
            {
              socialNetworks.map(socialNetwork =>
              <li className="my-3 font-light" key={socialNetwork.label}>
                <a className="text-indigo-800" href={socialNetwork.href}>{socialNetwork.label}</a>
              </li>
              )
            }
          </ul>
        </div>
      </div>
    </footer>
  );
}