import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "react-router";
import Google from "./Google-svg";
import { useState } from "react";
import { useLogin } from "@/Hooks/Service/Commen/Use-Auth";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const loginMutation = useLogin();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setEmailError("");
    setPasswordError("");

    let isValid = true;

    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setEmailError("Veuillez entrer un email valide.");
      isValid = false;
    }

    if (!password) {
      setPasswordError("Le mot de passe est requis.");
      isValid = false;
    }

    if (isValid) {
      loginMutation.mutate({ Email: email, Password: password });
    }
  };
  return (
    <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-2xl font-bold text-green-500">
          Connectez-vous à votre compte
        </h1>
        <p className="text-balance text-sm text-muted-foreground">
          Entrez votre email ci-dessous pour vous connecter à votre compte
        </p>
      </div>
      <div className="grid gap-6">
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="m@example.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {emailError && <p className="text-red-500 text-sm">{emailError}</p>}
        </div>
        <div className="grid gap-2">
          <div className="flex items-center">
            <Label htmlFor="password">Mot de passe</Label>
            <Link
              to="#"
              className="ml-auto text-sm underline-offset-4 hover:underline hover:text-green-500"
            >
              Mot de passe oublié ?
            </Link>
          </div>
          <Input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {passwordError && (
            <p className="text-red-500 text-sm">{passwordError}</p>
          )}
        </div>
        <Button
          type="submit"
          className="w-full bg-green-500 hover:bg-green-600"
        >
          Se connecter
        </Button>
        <div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
          <span className="relative z-10 bg-background px-2 text-muted-foreground">
            Ou connectez-vous avec
          </span>
        </div>
        <Button variant="outline" className="w-full">
          <Google />
          Se connecter avec Google
        </Button>
      </div>
      <div className="text-center text-sm">
        Vous n&apos;avez pas de compte ?{" "}
        <Link
          to="/sinscrire"
          className="underline underline-offset-4 hover:text-green-500"
        >
          Inscrivez-vous
        </Link>
      </div>
    </form>
  );
};
export default LoginForm;
