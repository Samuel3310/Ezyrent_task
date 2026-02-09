import { FaHome } from "react-icons/fa";
import { Link } from "react-router-dom";

const Navbar = () => {
  const links = [
    { to: "#", label: "Rent" },
    { to: "#", label: "Buy" },
    { to: "#", label: "Sell" },
  ];
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
        <div className="flex items-center gap-2">
          <FaHome className="w-8 h-8 text-primary-600" />
          <span className="text-2xl font-bold bg-linear-to-br from-primary-600 to-primary-800 bg-clip-text text-transparent">
            EzyRent
          </span>
        </div>
        <nav className="hidden md:flex gap-1">
          {links.map((link, index) => (
            <Link
              key={index}
              to={link.to}
              className="px-4 py-2 rounded-lg font-medium text-slate-600 hover:text-primary-600 hover:bg-primary-50 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <button className="px-5 py-2.5 bg-linear-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-full shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5">
          List Property
        </button>
      </div>
    </header>
  );
};

export default Navbar;
