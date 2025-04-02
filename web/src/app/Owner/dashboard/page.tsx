import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import EnvironmentDashboard from "./EnvironmentDashboard/EnvironmentDashboard";
import SocialDashboard from "./SocialDashboard/SocialDashboard";
import GovernanceDashboard from "./GovernanceDashboard/GovernanceDashboard";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("environment");

  const tabColors = {
    environment: "#10B981",
    social: "#3B82F6",
    governance: "#FF2511",
  };

  return (
    <div className="min-h-screen ">
      <div className=" py-8">
        <h1 className="text-4xl font-bold mb-8 text-center text-gray-800 dark:text-gray-100">
          ESG Insights 📊
        </h1>
        <h1 className="text-4xl font-bold mb-8 text-center text-gray-800 dark:text-gray-100">
          Pour un suivi analytique clair et précis
        </h1>
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="space-y-6"
        >
          <TabsList className="grid w-full grid-cols-3 gap-4  rounded-lg shadow-md">
            <TabsTrigger
              value="environment"
              className="data-[state=active]:bg-green-500 data-[state=active]:text-white transition-all"
            >
              Environnement
            </TabsTrigger>
            <TabsTrigger
              value="social"
              className="data-[state=active]:bg-blue-500 data-[state=active]:text-white transition-all"
            >
              Social
            </TabsTrigger>
            <TabsTrigger
              value="governance"
              className="data-[state=active]:bg-red-500 data-[state=active]:text-white transition-all"
            >
              Gouvernance
            </TabsTrigger>
          </TabsList>
          <TabsContent value="environment">
            <EnvironmentDashboard color={tabColors.environment} />
          </TabsContent>
          <TabsContent value="social">
            <SocialDashboard color={tabColors.social} />
          </TabsContent>
          <TabsContent value="governance">
            <GovernanceDashboard color={tabColors.governance} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
