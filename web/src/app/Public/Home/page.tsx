import Hero from "./Hero";
import AboutDeepC from "./About-DeepC";
import WhyDeepC from "./Why-DeepC";
import PopularClient from "./Popular-Client";
import Testimonials from "./Testimonials";
import TeamMembers from "./Team-Members";
import Newsletter from "./Newsletter";
import { Card } from "@/components/ui/card";

function Home() {
  return (
    <div className="">
      <Card>
        <div className="flex flex-col min-h-screen">
          {/* Hero Section */}
          <Hero />

          <main className="flex-grow container mx-auto px-4 py-4">
            {/* About Deep Cortex */}
            <AboutDeepC />

            {/* Why Choose Deep Cortex */}
            <WhyDeepC />

            {/* Popular Clients */}
            <PopularClient />

            {/* Testimonials */}
            <Testimonials />

            {/* Our Team Section */}
            <TeamMembers />

            {/* Newsletter Subscription */}
            <Newsletter />
          </main>
        </div>
      </Card>
    </div>
  );
}

export default Home;
