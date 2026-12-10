import { Link } from "react-router-dom";

export default function Header({
  title,
  isBarOpen,
  bannerImage = "/phot_header.jpg", // Remplace par le chemin exact de ton image dans /public
}) {
  return (
    <header>
      {/* Barre supérieure (Menu burger + Connexion) */}
      <div className="flex items-center justify-between m-4 mt-7 p-2">
        <button
          type="button"
          onClick={isBarOpen}
          aria-label="Ouvrir le menu"
          className="cursor-pointer p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </button>

        <Link
          to={"/connexion"}
          className="cursor-pointer font-medium text-gray-700 hover:text-indigo-900 hover:underline transition-colors"
        >
          Connexion
        </Link>
      </div>

  {/* Grande bannière avec photo de fond bien cadrée sur les étudiants */}
      <div
        className="relative flex items-center justify-center min-h-[280px] md:min-h-[340px] my-6 px-4 bg-slate-500 bg-cover overflow-hidden"
        style={{
          backgroundImage: `url('${bannerImage}')`,
          backgroundPosition: "center 22%", // Ajuste ce pourcentage (ex: 15% à 30%) selon la hauteur exacte des visages
        }}
      >
        {/* Voile bleu/indigo translucide */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2c4c9c]/70 via-[#3b5998]/65 to-[#2c4c9c]/70" />

        {/* Titre centré */}
        <h1 className="relative z-10 text-center text-2xl sm:text-3xl md:text-4xl text-white font-bold tracking-wide drop-shadow-md">
          {title?.toUpperCase()}
        </h1>
      </div>
    </header>
  );
}