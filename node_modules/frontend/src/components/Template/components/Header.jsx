import { Link } from "react-router-dom";

export default function Header({ title, isBarOpen }) {

  return (
    <header>
      <div className="flex justify-between m-4 mt-7 p-2">
        <button onClick={isBarOpen} className="cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
        <Link to={'/login'} className="cursor-pointer hover:underline">Connexion</Link>
      </div>
      <div className="flex justify-center py-10 my-7 text-2xl text-white font-bold bg-slate-400">{title.toUpperCase()}</div>
    </header>
  );
}