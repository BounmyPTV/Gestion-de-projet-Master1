export default function Header({ title }) {
  return (
    <header>
      <div className="flex mt-7 ms-7 p-2 gap-5">
        <button>ICON</button>
        <input className="p-2 border-1 border-gray-500 rounded-lg" type="search" placeholder="Rechercher..."/>
      </div>
      <div className="flex justify-center py-6 my-7 text-white bg-slate-400">{title.toUpperCase()}</div>
    </header>
  );
}