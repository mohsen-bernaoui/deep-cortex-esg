import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/app/Commen-Pages/ModeToggle";

export default function Header() {
  return (
    <header className="w-full z-40 fixed top-0 left-0 bg-background">
      <div className="container mx-auto min-h-20 flex items-center justify-between gap-4 px-4">
        <Link to="/" className="font-semibold">
          Deep Cortex
        </Link>
        <nav className="flex items-center gap-3" aria-label="Compte">
          <Link to="/seconnecter">
            <Button variant="outline">Se connecter</Button>
          </Link>
          <Link to="/sinscrire">
            <Button variant="default">S'inscrire</Button>
          </Link>
          <ModeToggle />
        </nav>
      </div>
    </header>
  );
}
