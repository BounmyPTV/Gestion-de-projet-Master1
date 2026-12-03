import { NavLink } from "react-router";

export default function Sidebar({ isOpen }) {
  const pages = [
    {label: "Accueil", href:"#"},
    {label: "Formations", href:"#"},
    {label: "MOA", href:"#"},
    {label: "Développeur-blockchain", href:"#"},
    {label: "Concepteur développeur d'applications no code", href:"#"},
    {label: "Approche", href:"#"},
    {label: "Notre équipe", href:"#"},
    {label: "Contactez-nous", href:"#"},
    {label: "Informations importantes", href:"#"},
  ]
  return (
    <aside  
      className={`overflow-hidden transition-[width,visibility] duration-300 ${
      isOpen ? "md:w-70 sm:w-full" : "invisible w-0"
      }`}
      >
      <nav className="h-full inset-y-0 left-0 w-70 flex flex-col shadow-xl bg-white">
        <img src="/public/logo-cefisi.png" alt="Logo CEFISI"></img> {/*LOGO CEFISI A INSERER*/} 
        <ul className="m-5">
          {
            pages.map(page => 
              <li className="rounded-xl transition duration-500 ease-in-out text-blue-950 hover:bg-gray-100 hover:text-black" key={page.label}>
              <NavLink className="p-2 block rounded-xl" to={page.href}>{page.label}</NavLink>
            </li>
            )
          }
        </ul>
      </nav>
    </aside>
  ); 
}