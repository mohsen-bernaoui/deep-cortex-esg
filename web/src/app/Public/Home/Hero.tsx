import { Button } from "@/components/ui/button";
import { WordRotate } from "@/components/ui/word-rotate";
import { Link } from "react-router-dom";

function Hero() {
  const word = [
    "Durable",
    "Écologique",
    "Responsable",
    "Soutenable",
    "Vert",
    "Éthique",
    "Intelligent",
    "Innovant",
    "Résilient",
    "Pérenne",
    "Évolutif",
    "Prospère",
    "Régénératif",
    "Fiable",
    "Équitable",
  ];

  return (
    <div className="w-full">
      {" "}
      {/* Ensure full width for the container */}
      <header
        className="relative bg-cover bg-center h-[500px] flex items-center justify-center w-full" // Make sure the header takes full width
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')",
        }}
      >
        <div className="absolute inset-0 opacity-60"></div>
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            <span className="block text-white">
              Rapports ESG Générés par IA
            </span>
            <span className="text-green-400 inline">
              pour un Avenir <WordRotate words={word} />
            </span>
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-white sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Donnez du pouvoir à votre organisation avec la technologie de pointe
            de Deep Cortex pour des rapports complets sur l'Environnement, le
            Social et la Gouvernance.
          </p>
          <div className="mt-5 max-w-md mx-auto sm:flex sm:justify-center md:mt-8">
            <div className="rounded-md shadow">
              <Button asChild size="lg" className="bg-green-400">
                <Link to="/inscription">Commencer</Link>
              </Button>
            </div>
            <div className="mt-3 rounded-md shadow sm:mt-0 sm:ml-3">
              <Button variant="outline" asChild size="lg">
                <Link to="/connexion">Connexion</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}

export default Hero;
