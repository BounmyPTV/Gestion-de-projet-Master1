import { useNavigate } from "react-router";

export default function Login() {
  const home = useNavigate();
  const goBack = useNavigate();
  return (
    <>
      <div className="flex">
        <div className="flex flex-col px-20 md:w-1/2 bg-white ">

          <button onClick={() => home("/")} className="flex justify-center cursor-pointer">
            <img src="/logo-cefisi.png" alt="Logo CEFISI" className="w-40"/> {/* LOGO A CHANGER */}
          </button>
          
          <div className="flex flex-col justify-center">
            <h1 className="flex justify-center my-8 text-3xl">Connexion</h1>
            <form action="" className="flex flex-col gap-y-3">
              <label htmlFor="id">Identifiant ou adresse e-mail</label>
              <input id="id" type="text" className="p-2 text-sm rounded-lg border-1 border-gray-300" required/>
              <label htmlFor="">Mot de passe</label>
              <input id="password" type="password" className="p-2 text-sm rounded-lg border-1 border-gray-300"/>
              <div className="flex flex-row">
                <input id="remember" type="checkbox" className="gap-x-3"/>
                <label htmlFor="remember" >Se souvenir de moi</label>
              </div>
              <button type="submit" className="p-2 font-bold bg-indigo-600 rounded-lg text-white cursor-pointer">Se connecter</button>
              <a href="#" className="text-sm underline">Mot de passe oublié</a>
            </form>
          </div>
            <button onClick={() => goBack(-1)} className="flex w-fit mt-6 cursor-pointer hover:underline">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
              </svg>
              Retour
            </button>
        </div>

        <div>
        </div>
        <div className="w-1/2 bg-[url(/project.avif)] bg-cover bg-center min-h-screen brightness-50">
        </div>
      </div>
    </>
  );
}