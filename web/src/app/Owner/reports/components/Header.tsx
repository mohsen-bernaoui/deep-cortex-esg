import { FileText, BarChart2, Settings, User } from "lucide-react";

export function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-4 shadow-lg">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <BarChart2 className="w-8 h-8" />
          <h1 className="text-2xl font-bold">ESG Analytics Pro</h1>
        </div>
        <nav>
          <ul className="flex space-x-6">
            <li>
              <a
                href="#"
                className="flex items-center hover:text-blue-200 transition-colors duration-200"
              >
                <BarChart2 className="w-5 h-5 mr-1" /> Tableau de bord
              </a>
            </li>
            <li>
              <a
                href="#"
                className="flex items-center hover:text-blue-200 transition-colors duration-200"
              >
                <FileText className="w-5 h-5 mr-1" /> Rapports
              </a>
            </li>
            <li>
              <a
                href="#"
                className="flex items-center hover:text-blue-200 transition-colors duration-200"
              >
                <Settings className="w-5 h-5 mr-1" /> Paramètres
              </a>
            </li>
            <li>
              <a
                href="#"
                className="flex items-center hover:text-blue-200 transition-colors duration-200"
              >
                <User className="w-5 h-5 mr-1" /> Profil
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
