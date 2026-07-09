export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-800 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        <h1 className="text-2xl font-bold text-white">
          Baby
        </h1>

        <ul className="flex gap-8 text-gray-300">
          <li className="hover:text-blue-400 cursor-pointer">Home</li>
          <li className="hover:text-blue-400 cursor-pointer">About</li>
          <li className="hover:text-blue-400 cursor-pointer">Research</li>
          <li className="hover:text-blue-400 cursor-pointer">Publications</li>
          <li className="hover:text-blue-400 cursor-pointer">Contact</li>
        </ul>

      </div>
    </nav>
  );
}