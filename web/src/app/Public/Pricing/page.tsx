import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import Invoice from "./Invoice";
import { Button } from "@/components/ui/button";
export default function Tarification() {
  const checkIcon = (
    <svg
      className="w-5 h-5 mx-auto text-green-600"
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" />
    </svg>
  );
  const minusIcon = (
    <svg
      className="w-5 h-5 mx-auto text-red-500"
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path d="M4 10a.75.75 0 01.75-.75h10.5a.75.75 0 010 1.5H4.75A.75.75 0 014 10z" />
    </svg>
  );

  const plans = [
    {
      name: "Basique",
      desc: "Idéal pour les petites entreprises débutantes.",
      price: "99€",
    },
    {
      name: "Pro",
      desc: "Pour les entreprises en croissance avec des besoins avancés.",
      price: "299€",
    },
    {
      name: "Entreprise",
      desc: "Solution sur mesure pour les grandes organisations.",
      price: "Sur mesure",
    },
  ];

  const features = [
    {
      label: "Suivi des métriques ESG de base",
      basic: checkIcon,
      pro: checkIcon,
      enterprise: checkIcon,
    },
    {
      label: "Génération de rapports mensuels",
      basic: checkIcon,
      pro: checkIcon,
      enterprise: checkIcon,
    },
    {
      label: "Support par email",
      basic: checkIcon,
      pro: checkIcon,
      enterprise: checkIcon,
    },
    {
      label: "Suivi avancé des métriques ESG",
      basic: minusIcon,
      pro: checkIcon,
      enterprise: checkIcon,
    },
    {
      label: "Génération de rapports hebdomadaires",
      basic: minusIcon,
      pro: checkIcon,
      enterprise: checkIcon,
    },
    {
      label: "Tableau de bord personnalisé",
      basic: minusIcon,
      pro: checkIcon,
      enterprise: checkIcon,
    },
    {
      label: "Support prioritaire",
      basic: minusIcon,
      pro: checkIcon,
      enterprise: checkIcon,
    },
    {
      label: "Génération de rapports en temps réel",
      basic: minusIcon,
      pro: minusIcon,
      enterprise: checkIcon,
    },
    {
      label: "Accès API",
      basic: minusIcon,
      pro: minusIcon,
      enterprise: checkIcon,
    },
  ];

  return (
    <section className="py-14 max-w-screen-xl mx-auto text-gray-900 relative">
      <div className="relative ml-6 max-w-xl space-y-3 px-4 sm:text-left">
        <p className="text-green-600 text-3xl font-bold sm:text-6xl">
          Comparez nos plans et choisissez le vôtre
        </p>
        <p className="text-gray-700 max-w-xl">
          Trouvez la solution adaptée à vos besoins en matière de suivi et de
          rapports ESG.
        </p>
      </div>

      <div className="mt-16">
        <div className="py-6 border-b bg-transparent">
          <div className="max-w-screen-xl mx-auto">
            <ul className="ml-auto flex gap-x-6 px-4 md:px-8 lg:max-w-3xl">
              {plans.map((plan, idx) => (
                <li key={idx} className="space-y-4 w-full hidden lg:block">
                  <div className="text-gray-900 font-medium">{plan.name}</div>
                  <div className="text-black text-3xl font-semibold">
                    {plan.price}{" "}
                    <span className="text-lg text-gray-700 font-normal">
                      /mois
                    </span>
                  </div>
                  <p className="text-sm text-gray-700">{plan.desc}</p>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="mt-4 w-full text-lg bg-green-600 hover:bg-green-700 px-4 py-2 text-white rounded-md">
                        Commencer
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="p-1 max-w-7xl max-h-[90vh] overflow-y-auto">
                      <Invoice />
                    </DialogContent>
                  </Dialog>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="max-w-screen-xl mx-auto mt-10 space-y-4 px-4 overflow-auto md:overflow-visible md:px-8">
          <table className="w-full table-auto text-sm text-left">
            <thead className="text-gray-900 font-semibold border-b">
              <tr>
                <th className="py-6 text-gray-800">Caractéristiques</th>
                <th className="text-center w-[250px] px-6 py-4 hidden lg:table-cell text-gray-800">
                  Basique
                </th>
                <th className="text-center w-[250px] px-6 py-4 hidden lg:table-cell text-gray-800">
                  Pro
                </th>
                <th className="text-center w-[250px] px-6 py-4 hidden lg:table-cell text-gray-800">
                  Entreprise
                </th>
              </tr>
            </thead>
            <tbody className="text-gray-800 divide-y">
              {features.map((item, idx) => (
                <tr key={idx}>
                  <td className="px-6 py-4">{item.label}</td>
                  <td className="text-center w-[250px] px-6 py-4 hidden lg:table-cell">
                    {item.basic}
                  </td>
                  <td className="text-center w-[250px] px-6 py-4 hidden lg:table-cell">
                    {item.pro}
                  </td>
                  <td className="text-center w-[250px] px-6 py-4 hidden lg:table-cell">
                    {item.enterprise}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
