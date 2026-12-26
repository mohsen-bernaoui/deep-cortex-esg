import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  useUpdateUserProfile,
  useViewPersonalInfo,
} from "@/Hooks/Service/Employee/Use-User";
import { useAppSelector } from "@/Redux/Store";
import { useUpdateEmployeeProfile } from "@/Hooks/Service/Employee/Use-Employee";
import PersonalInfoForm from "./Personal/Form/personal-info-form";
import ProfessionalInfoForm from "./Professional/Form/professional-info-form";
import { useCompanySelection } from "@/Hooks/Utility/use-Company-Selection";
import PageHeader from "../Header/page-header";
import { Briefcase, Pencil, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import PersonalInfoView from "./Personal/View/personal-info-view";
import ProfessionalInfoView from "./Professional/View/professional-info-view";

export default function ProfilePage() {
  const { userId } = useCompanySelection();
  const { isLoading } = useViewPersonalInfo(userId);

  const userInfo = useAppSelector(
    (state) => state.UserInformation.userInformation
  );
  const employee = useAppSelector((state) => state.Employee.employee);

  const updateUserProfile = useUpdateUserProfile(userId);
  const updateEmployeeProfile = useUpdateEmployeeProfile(employee?.UserId ?? "");

  const [activeTab, setActiveTab] = useState("personnel");
  const [isEditing, setIsEditing] = useState(false);

  const handleCancelEdit = () => {
    setIsEditing(false);
  };
  return (
    <div className="container mx-auto py-6 px-4 sm:px-6">
      <PageHeader
        title="Profil"
        description="Consultez et modifiez vos informations personnelles et professionnelles"
        icon={<User className="h-6 w-6" />}
      />

      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="w-full mt-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <TabsList className="grid w-full grid-cols-2 sm:w-auto sm:flex sm:gap-1">
            <TabsTrigger
              value="personnel"
              className="flex items-center gap-2 py-2 px-3 text-sm sm:text-base"
            >
              <User className="h-4 w-4 shrink-0" />
              <span className="truncate">Informations Personnelles</span>
            </TabsTrigger>
            <TabsTrigger
              value="professionnel"
              className="flex items-center gap-2 py-2 px-3 text-sm sm:text-base"
            >
              <Briefcase className="h-4 w-4 shrink-0" />
              <span className="truncate">Informations Professionnelles</span>
            </TabsTrigger>
          </TabsList>

          {!isEditing && (
            <Button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2"
            >
              <Pencil className="h-4 w-4" />
              <span>Modifier</span>
            </Button>
          )}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>
              {activeTab === "personnel"
                ? "Informations Personnelles"
                : "Informations Professionnelles"}
            </CardTitle>
            <CardDescription>
              {isEditing
                ? activeTab === "personnel"
                  ? "Mettez à jour vos informations personnelles"
                  : "Mettez à jour vos informations professionnelles"
                : activeTab === "personnel"
                ? "Consultez vos informations personnelles"
                : "Consultez vos informations professionnelles"}
            </CardDescription>
          </CardHeader>

          <CardContent>
            <TabsContent value="personnel" className="mt-0">
              {isLoading ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
              ) : isEditing ? (
                <PersonalInfoForm
                  userInfo={userInfo}
                  onSubmit={(data) => {
                    updateUserProfile.mutate(data);
                    setIsEditing(false);
                  }}
                  isSubmitting={updateUserProfile.isLoading}
                  onCancel={handleCancelEdit}
                />
              ) : (
                <PersonalInfoView userInfo={userInfo} />
              )}
            </TabsContent>

            <TabsContent value="professionnel" className="mt-0">
              {isLoading ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
              ) : isEditing ? (
                <ProfessionalInfoForm
                  employee={employee}
                  onSubmit={(data) => {
                    updateEmployeeProfile.mutate(data);
                    setIsEditing(false);
                  }}
                  isSubmitting={updateEmployeeProfile.isLoading}
                  onCancel={handleCancelEdit}
                />
              ) : (
                <ProfessionalInfoView employee={employee} />
              )}
            </TabsContent>
          </CardContent>
        </Card>
      </Tabs>
    </div>
  );
}
