import { Link, useNavigate } from "react-router-dom";

export default function Header({
  title,
  isBarOpen,
  bannerImage = "/phot_header.jpg",
}) {
  const navigate = useNavigate();
  const token = localStorage.getItem("cefisi_token");
  const role = localStorage.getItem("cefisi_role");

  const handleLogout = () => {
    localStorage.removeItem("cefisi_token");
    localStorage.removeItem("cefisi_admin_email");
    localStorage.removeItem("cefisi_role");
    navigate("/");
  };

  return (
    <header>
      {/* Barre supérieure (Menu burger + Bouton Connexion / Espace personnel) */}
      <div className="flex items-center justify-between m-4 mt-7 p-2">
        <button
          type="button"
          onClick={isBarOpen}
          aria-label="Ouvrir le menu"
          className="cursor-pointer p-2 rounded-xl text-gray-700 hover:text-[#2c4c9c] hover:bg-blue-50 transition-all duration-200 active:scale-95"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.8"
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

        {/* Zone Connexion / Espace interactif */}
        <div className="flex items-center gap-2.5">
          {token ? (
            <>
              <Link
                to={role === "admin" ? "/admin" : "/espace-etudiant"}
                className="group cursor-pointer inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2c4c9c] via-[#3b5998] to-indigo-800 hover:from-[#233d7d] hover:to-indigo-700 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
              >
                <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{role === "admin" ? "Espace Admin" : "Mon Espace"}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                  />
                </svg>
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                title="Se déconnecter"
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white hover:bg-red-50 hover:border-red-200 px-3 py-2.5 text-xs sm:text-sm font-medium text-gray-600 hover:text-red-600 shadow-xs transition-all duration-200 active:scale-95"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.8"
                  stroke="currentColor"
                  className="size-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9"
                  />
                </svg>
                <span className="hidden sm:inline">Déconnexion</span>
              </button>
            </>
          ) : (
            <Link
              to="/connexion"
              className="group cursor-pointer inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2c4c9c] via-[#3b5998] to-indigo-800 hover:from-[#233d7d] hover:to-indigo-700 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.8"
                stroke="currentColor"
                className="size-4 text-blue-200 transition-transform duration-200 group-hover:scale-110"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                />
              </svg>
              <span>Connexion</span>
            </Link>
          )}
        </div>
      </div>

      {/* Grande bannière avec photo de fond bien cadrée sur les étudiants */}
      <div
        className="relative flex items-center justify-center min-h-[280px] md:min-h-[340px] my-6 px-4 bg-slate-500 bg-cover overflow-hidden"
        style={{
          backgroundImage: `url('${bannerImage}')`,
          backgroundPosition: "center 22%",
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