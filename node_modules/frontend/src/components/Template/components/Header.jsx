
export default function Header({ title, isBarOpen }) {

  return (
    <header>
      <div className="flex mt-7 ms-7 p-2 gap-5">
        <button onClick={isBarOpen}>ICON</button>
        <input className="p-2 border-1 border-gray-500 rounded-lg" type="search" placeholder="Rechercher..."/>
      </div>
      <div className="flex justify-center py-10 my-7 text-2xl text-white font-bold bg-slate-400">{title.toUpperCase()}</div>
    </header>
  );
}