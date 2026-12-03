
export default function Header({ title, isBarOpen }) {

  return (
    <header>
      <div className="flex mt-7 ms-7 p-2 gap-5">
        <button onClick={isBarOpen} className="cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
        <div className="flex p-2 border-1 border-gray-500 rounded-lg">
          <input className="caret-pink-500" type="search" placeholder="Rechercher..."/>
          <button className="cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
              <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
          </button>

        </div>
      </div>
      <div className="flex justify-center py-10 my-7 text-2xl text-white font-bold bg-slate-400">{title.toUpperCase()}</div>
    </header>
  );
}