import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState } from "react";

function Newsletter() {
  const [email, setEmail] = useState("");
  return (
    <Card className="mb-4 bg-green-600 text-primary-foreground">
      <CardContent className="pt-6">
        <h2 className="text-2xl font-bold mb-4 text-center">Restez informé</h2>
        <p className="mb-6 text-center">
          Abonnez-vous à notre newsletter pour les dernières mises à jour sur
          nos solutions ESG
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
          className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto"
        >
          <Input
            type="email"
            placeholder="Votre adresse email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-grow bg-primary-foreground text-primary"
            required
          />
          <Button
            type="submit"
            variant="secondary"
            className="w-full sm:w-auto"
          >
            S'abonner
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
export default Newsletter;
