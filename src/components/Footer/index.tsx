import { FaHome } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <FaHome className="w-8 h-8 text-white" strokeWidth={2} />
            <span className="text-2xl font-bold bg-linear-to-br from-primary-600 to-primary-800 bg-clip-text text-transparent">
              EzyRent
            </span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
            Making rental property search simple and enjoyable across Nigeria.
          </p>
        </div>
        <div className="col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-slate-200">
              Company
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="#"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Press
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-slate-200">
              Support
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="#"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Help Center
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-slate-200">
              Legal
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="#"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Privacy
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Terms
                </Link>
              </li>
              <li>
                <Link
                  to="#"
                  className="text-slate-400 hover:text-white transition-colors text-sm"
                >
                  Cookies
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800 py-6 text-center text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} EzyRent. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
