import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const champ =
  "w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 aria-[invalid=true]:border-red-500";

function ChampMotDePasse({ id, label, value, onChange, autoComplete, erreur }) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-xs sm:text-sm font-semibold text-gray-900">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          required
          aria-invalid={Boolean(erreur)}
          className={`${champ} pr-10`}
        />
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          aria-label={visible ? "Masquer le mot de passe" : "Afficher le mot de passe"}
          className="absolute inset-y-0 right-0 flex cursor-pointer items-center px-3 text-gray-500 hover:text-gray-800"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5">
            {visible ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
            ) : (
              <>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              </>
            )}
          </svg>
        </button>
      </div>
    </div>
  );
}

export default function Inscription() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    prenom: "",
    nom: "",
    email: "",
    motDePasse: "",
    confirmation: "",
    accepte: false,
  });
  const [erreur, setErreur] = useState("");
  const [envoi, setEnvoi] = useState(false);

  function onChange(e) {
    const { name, type, value, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  async function onSubmit(e) {
    e.preventDefault();
    setErreur("");

    if (form.motDePasse.length < 8) {
      return setErreur("Le mot de passe doit contenir au moins 8 caractères.");
    }
    if (form.motDePasse !== form.confirmation) {
      return setErreur("Les deux mots de passe ne correspondent pas.");
    }
    if (!form.accepte) {
      return setErreur("Vous devez accepter la politique de confidentialité.");
    }

    setEnvoi(true);
    try {
      const res = await fetch("http://localhost:3001/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prenom: form.prenom,
          nom: form.nom,
          email: form.email,
          motDePasse: form.motDePasse,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.erreur || "L'inscription a échoué.");
      }

      navigate("/connexion");
    } catch (err) {
      setErreur(err.message || "L'inscription a échoué. Veuillez réessayer.");
    } finally {
      setEnvoi(false);
    }
  }

  return (
    <div className="grid h-screen overflow-hidden grid-cols-1 md:grid-cols-2">
      {/* Colonne formulaire */}
      <div className="flex h-full flex-col justify-between px-8 py-4 sm:px-14 lg:px-20">
        <img src="/logo-cefisi.png" alt="CEFISI" className="mx-auto h-16 w-auto object-contain shrink-0" />

        <main className="my-auto w-full max-w-md self-center">
          <h1 className="mb-3 text-center text-2xl sm:text-3xl font-semibold text-gray-900">
            Inscription
          </h1>

          <form onSubmit={onSubmit} noValidate className="space-y-2.5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="prenom" className="mb-1 block text-xs sm:text-sm font-semibold text-gray-900">
                  Prénom
                </label>
                <input
                  id="prenom"
                  name="prenom"
                  value={form.prenom}
                  onChange={onChange}
                  required
                  autoComplete="given-name"
                  className={champ}
                />
              </div>
              <div>
                <label htmlFor="nom" className="mb-1 block text-xs sm:text-sm font-semibold text-gray-900">
                  Nom
                </label>
                <input
                  id="nom"
                  name="nom"
                  value={form.nom}
                  onChange={onChange}
                  required
                  autoComplete="family-name"
                  className={champ}
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="mb-1 block text-xs sm:text-sm font-semibold text-gray-900">
                Adresse e-mail
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                required
                autoComplete="email"
                placeholder="ex. prenom.nom@cefisi.fr"
                className={champ}
              />
            </div>

            <ChampMotDePasse
              id="motDePasse"
              label="Mot de passe"
              value={form.motDePasse}
              onChange={onChange}
              autoComplete="new-password"
            />
            <p className="-mt-1 text-xs text-gray-500">8 caractères minimum.</p>

            <ChampMotDePasse
              id="confirmation"
              label="Confirmer le mot de passe"
              value={form.confirmation}
              onChange={onChange}
              autoComplete="new-password"
              erreur={form.confirmation && form.confirmation !== form.motDePasse}
            />

            <label className="flex cursor-pointer items-center gap-2 text-xs text-gray-700 pt-0.5">
              <input
                type="checkbox"
                name="accepte"
                checked={form.accepte}
                onChange={onChange}
                className="size-4 cursor-pointer accent-indigo-600"
              />
              <span>
                J'ai lu et j'accepte la{" "}
                <Link to="/politique-de-confidentialite" className="text-indigo-700 underline underline-offset-4">
                  politique de confidentialité
                </Link>
                .
              </span>
            </label>

            {erreur && (
              <p role="alert" className="rounded-lg bg-red-50 px-3 py-1.5 text-xs text-red-700">
                {erreur}
              </p>
            )}

            <button
              type="submit"
              disabled={envoi}
              className="w-full cursor-pointer rounded-lg bg-indigo-600 px-4 py-2.5 text-sm sm:text-base font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {envoi ? "Création du compte…" : "Créer mon compte"}
            </button>

            <p className="text-center text-xs sm:text-sm text-gray-700">
              Déjà un compte ?{" "}
              <Link to="/connexion" className="font-semibold text-indigo-700 underline underline-offset-4">
                Se connecter
              </Link>
            </p>
          </form>
        </main>

        <Link to="/" className="flex items-center gap-1.5 self-start text-sm font-medium text-gray-800 hover:text-indigo-700 shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
          </svg>
          Retour
        </Link>
      </div>

      {/* Colonne image identique à la page Connexion */}
      <div
        className="relative hidden md:block h-full w-full bg-cover bg-center"
        style={{ backgroundImage: "url('/project.avif')" }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-black/55" />
      </div>
    </div>
  );
}