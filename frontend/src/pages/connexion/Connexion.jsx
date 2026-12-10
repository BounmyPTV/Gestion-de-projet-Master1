import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

export default function Login() {
  const navigate = useNavigate();

  // États du formulaire
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  // États d'interface et d'interaction
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetMessage, setResetMessage] = useState("");

  // Charger l'identifiant mémorisé au montage du composant
  useEffect(() => {
    const savedId = localStorage.getItem("cefisi_remembered_id");
    if (savedId) {
      setIdentifier(savedId);
      setRememberMe(true);
    }
  }, []);

  // Soumission du formulaire de connexion
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!identifier.trim()) {
      setError("Veuillez saisir votre identifiant ou votre adresse e-mail.");
      return;
    }

    if (password.length < 4) {
      setError("Le mot de passe doit contenir au moins 4 caractères.");
      return;
    }

    setIsLoading(true);

 try {
      const response = await fetch("http://localhost:3001/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: identifier, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.erreur || "Identifiant ou mot de passe incorrect.");
      }

      // Enregistrer le token JWT pour accéder à l'espace Admin
      localStorage.setItem("cefisi_token", data.token);
      localStorage.setItem("cefisi_admin_email", data.email);
      localStorage.setItem("cefisi_role", data.role);

      if (rememberMe) {
        localStorage.setItem("cefisi_remembered_id", identifier);
      } else {
        localStorage.removeItem("cefisi_remembered_id");
      }
      
      if (data.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/espace-etudiant");
      }

      // Rediriger directement vers l'espace Admin de gestion des pages
     // navigate("/admin");
    } catch (err) {
      setError(err.message || "Impossible de contacter le serveur.");
    } finally {
      setIsLoading(false);
    }
  };

  // Gestion de la réinitialisation du mot de passe
  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (!resetEmail.trim()) return;
    setResetMessage(
      `Si un compte est associé à ${resetEmail}, un lien de réinitialisation vient d'être envoyé.`
    );
    setResetEmail("");
  };

  return (
    <div className="flex min-h-screen bg-white">
      {/* Colonne gauche : Formulaire */}
      <div className="flex flex-col justify-between w-full px-8 py-8 sm:px-16 md:w-1/2 lg:px-20">
        {/* Logo */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="cursor-pointer transition-transform hover:scale-105 focus:outline-none"
          >
            <img src="/logo-cefisi.png" alt="Logo CEFISI" className="w-40" />
          </button>
        </div>

        {/* Bloc central */}
        <div className="flex flex-col justify-center my-auto">
          <h1 className="my-6 text-3xl font-semibold text-center text-gray-800">
            Connexion
          </h1>

          {/* Message d'erreur dynamique */}
          {error && (
            <div
              role="alert"
              className="p-3 mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-y-4" noValidate>
            {/* Identifiant / Email */}
            <div className="flex flex-col gap-y-1">
              <label htmlFor="id" className="text-sm font-medium text-gray-700">
                Identifiant ou adresse e-mail
              </label>
              <input
                id="id"
                type="text"
                value={identifier}
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  if (error) setError("");
                }}
                placeholder="ex. prenom.nom@cefisi.fr"
                className="p-2.5 text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                required
              />
            </div>

            {/* Mot de passe + bouton Afficher/Masquer */}
            <div className="flex flex-col gap-y-1">
              <label htmlFor="password" className="text-sm font-medium text-gray-700">
                Mot de passe
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="••••••••"
                  className="w-full p-2.5 pr-10 text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={
                    showPassword
                      ? "Masquer le mot de passe"
                      : "Afficher le mot de passe"
                  }
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-500 hover:text-gray-700 cursor-pointer"
                >
                  {showPassword ? (
                    /* Icône œil barré */
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
                    </svg>
                  ) : (
                    /* Icône œil ouvert */
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Se souvenir de moi + Mot de passe oublié */}
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="remember" className="flex items-center gap-2 cursor-pointer text-gray-700">
                <input
                  id="remember"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                />
                Se souvenir de moi
              </label>

              <button
                type="button"
                onClick={() => {
                  setResetMessage("");
                  setShowForgotModal(true);
                }}
                className="text-indigo-600 underline hover:text-indigo-800 cursor-pointer"
              >
                Mot de passe oublié ?
              </button>
            </div>

            {/* Bouton de soumission avec état de chargement */}
            <button
              type="submit"
              disabled={isLoading}
              className="flex items-center justify-center gap-2 p-2.5 mt-2 font-bold bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 rounded-lg text-white cursor-pointer transition"
            >
              {isLoading ? (
                <>
                  <span className="size-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Connexion en cours...
                </>
              ) : (
                "Se connecter"
              )}
            </button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <span className="h-px flex-1 bg-gray-200" />
            <span className="text-sm text-gray-500">ou</span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <button
            type="button"
            onClick={() => navigate("/inscription")}
            className="p-2.5 font-bold text-indigo-600 border border-indigo-600 hover:bg-indigo-50 rounded-lg cursor-pointer transition"
          >
            Créer un compte
          </button>
        </div>

        {/* Bouton Retour */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 w-fit mt-6 text-gray-700 hover:text-indigo-600 cursor-pointer hover:underline transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="size-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
            />
          </svg>
          Retour
        </button>
      </div>

      {/* Colonne droite : Image */}
      <div className="hidden md:block md:w-1/2 bg-[url(/project.avif)] bg-cover bg-center min-h-screen brightness-50" />

      {/* Modale interactive "Mot de passe oublié" */}
      {showForgotModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setShowForgotModal(false)}
        >
          <div
            className="w-full max-w-md p-6 bg-white rounded-xl shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              Réinitialiser le mot de passe
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Entrez votre adresse e-mail pour recevoir un lien de réinitialisation.
            </p>

            {resetMessage ? (
              <div className="p-3 mb-4 text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg">
                {resetMessage}
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} className="flex flex-col gap-3">
                <input
                  type="email"
                  required
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="votre.email@exemple.fr"
                  className="p-2.5 text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="submit"
                  className="p-2.5 font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg cursor-pointer transition"
                >
                  Envoyer le lien
                </button>
              </form>
            )}

            <button
              type="button"
              onClick={() => setShowForgotModal(false)}
              className="w-full mt-3 text-sm text-gray-500 hover:text-gray-800 cursor-pointer"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}