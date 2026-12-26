import { Button } from "@/components/ui/button";
import SvgComponent from "./SignIn-svg";
import SignInForm from "./SignInForm";
import Google from "../connexion/Google-svg";
import { Link } from "react-router";

function SignIn() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2 mt-3">
      <div className="relative hidden lg:flex items-center justify-center">
        <SvgComponent />
      </div>
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start"></div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-2xl">
            <SignInForm />
            <Button variant="outline" className="w-full mb-4">
              <Google />
              S'inscrire avec Google
            </Button>

            <div className="text-center text-sm mt-4 mb-10">
              Vous avez déjà un compte ?{" "}
              <Link
                to="/seconnecter"
                className="underline underline-offset-4 hover:text-green-500"
              >
                Connectez-vous
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignIn;
