import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import {
  Briefcase,
  TrendingUp,
  Users,
  Star,
  Landmark,
  HandCoins,
  Building2,
} from "lucide-react";

function PopularClient() {
  const clients = [
    { name: "Poulina", icon: Briefcase },
    { name: "UBCI", icon: TrendingUp },
    { name: "Délice HOLDING", icon: Users },
    { name: "Assurances Maghrebia", icon: Star },
    { name: "Société Générale", icon: Building2 },
    { name: "Banque de l'Habitat", icon: HandCoins },
    { name: "Banque de Tunisie", icon: Landmark },
  ];

  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    setTimeout(() => {
      if (api.selectedScrollSnap() + 1 === api.scrollSnapList().length) {
        setCurrent(0);
        api.scrollTo(0);
      } else {
        api.scrollNext();
        setCurrent(current + 1);
      }
    }, 1000);
  }, [api, current]);

  return (
    <div className="w-full py-20 lg:py-40">
      <div className="container mx-auto">
        <div className="flex flex-col  gap-10">
          <h2 className="text-xl md:text-3xl md:text-5xl tracking-tighter lg:max-w-xl font-regular text-left">
          Fiable par les leaders du marché
          </h2>
          <Carousel setApi={setApi} className="w-full">
            <CarouselContent>
              {clients.map((client, index) => (
                <CarouselItem className="basis-1/4 lg:basis-1/6" key={index}>
                  <div className="flex rounded-md aspect-square bg-muted items-center justify-center p-6">
                    <client.icon className="h-12 w-12 mx-auto mb-4 text-green-500" />
                  </div>
                  <div className="text-center mt-2 text-sm">{client.name}</div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </div>
  );
}

export default PopularClient;
