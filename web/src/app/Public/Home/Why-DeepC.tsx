import { Card, CardContent } from "@/components/ui/card";
import React from "react";

function WhyDeepC() {
  return (
    <div>
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center text-green-600 ">
          Pourquoi choisir Deep Cortex ?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Expertise Avancée en IA Générative",
              description:
                "Nos solutions s'appuient sur les dernières avancées en IA pour fournir des rapports ESG précis et fiables.",
            },
            {
              title: "Gain de Temps et Efficacité",
              description:
                "Simplifiez vos processus grâce à notre technologie intuitive qui réduit considérablement le temps de traitement des données ESG.",
            },
            {
              title: "Personnalisation pour Chaque Entreprise",
              description:
                "Adaptez nos outils à vos besoins spécifiques pour maximiser l'impact et la pertinence de vos rapports ESG.",
            },
          ].map((feature, index) => (
            <Card
              key={index}
              className="text-center hover:shadow-lg transition-shadow"
            >
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p>{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
export default WhyDeepC;
