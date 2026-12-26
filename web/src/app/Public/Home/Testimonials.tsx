import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

function Testimonials() {
  const Testimonials = [
    {
      quote:
        "Grâce à DeepCortex, notre entreprise a trouvé une solution innovante pour des rapports ESG complets et précis !",
      name: "Alex Johnson",
      designation: "CEO, XYZ Company",
      src: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=3560&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "Les outils proposés par DeepCortex nous ont permis d'optimiser nos processus ESG et de gagner un temps précieux.",
      name: "Emily Chen",
      designation: "CFO, ABC Company",
      src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      quote:
        "DeepCortex nous a permis de mettre en place une stratégie ESG efficace et de gagner en compétitivité.",
      name: "John Doe",
      designation: "CTO, PQR Company",
      src: "https://images.unsplash.com/photo-1623582854588-d60de57fa33f?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];
  return (
    <div>
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center text-green-600">
          Ce que disent nos clients
        </h2>
        <div className="relative flex h-80 w-full flex-col items-center justify-center overflow-hidden">
          <AnimatedTestimonials testimonials={Testimonials} />
        </div>
      </section>
    </div>
  );
}
export default Testimonials;