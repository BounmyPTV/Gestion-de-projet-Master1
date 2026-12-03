export default function Login() {
  return (
    <>
      <div className="flex">
        <div className="flex flex-col px-20 md:w-1/2 bg-white ">

          <div className="flex justify-center">
            <img src="/logo-cefisi.png" alt="Logo CEFISI" className="w-40"/> {/* LOGO A CHANGER */}
          </div>
          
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
              <button type="submit" className="p-2 font-bold bg-indigo-600 rounded-lg text-white">Se connecter</button>
              <a href="#" className="text-sm underline">Mot de passe oublié</a>
            </form>
          </div>
        </div>

        <div className="w-1/2 bg-[url(/students.jpg)] bg-cover bg-center min-h-screen brightness-50">
        </div>
      </div>
    </>
  );
}