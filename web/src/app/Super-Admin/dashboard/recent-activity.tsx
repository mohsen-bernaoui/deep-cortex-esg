"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useGetAllUsers } from "@/Hooks/Service/Super Admin/Use-Profile";
import { useGetAllCompanies } from "@/Hooks/Service/Super Admin/Use-Company";
import { useGetAllDocuments } from "@/Hooks/Service/Super Admin/Use-Company-Documents";
import { UserId } from "@/LocalStorageUtils/Local Storage Utils";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Skeleton } from "@/components/ui/skeleton";

export function RecentActivity() {
  const userId = UserId();
  const { data: usersData, isLoading: usersLoading } = useGetAllUsers({
    page: 1,
    limit: 5,
  });
  const { data: companiesData, isLoading: companiesLoading } =
    useGetAllCompanies({ page: 1, limit: 5 });
  const { data: documentsData, isLoading: documentsLoading } =
    useGetAllDocuments({ page: 1, limit: 5 });

  const isLoading = usersLoading || companiesLoading || documentsLoading;

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex items-center space-x-4">
            <Skeleton className="h-8 w-8 rounded-full" />
            <div className="flex-1 space-y-1">
              <Skeleton className="h-4 w-[250px]" />
              <Skeleton className="h-3 w-[200px]" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Combine and sort recent activities
  const activities = [];

  // Add recent users
  if (usersData?.data) {
    usersData.data.slice(0, 2).forEach((user: any) => {
      activities.push({
        id: `user-${user.User._id}`,
        user: user.UserInformation
          ? `${user.UserInformation.Firstname} ${user.UserInformation.Lastname}`
          : user.User.Email,
        action: "s'est inscrit sur la plateforme",
        company: "",
        time: format(new Date(user.User.createdAt), "dd/MM/yyyy à HH:mm", {
          locale: fr,
        }),
        avatar: "/placeholder.svg?height=32&width=32",
        type: "user",
      });
    });
  }

  // Add recent companies
  if (companiesData?.data) {
    companiesData.data.slice(0, 2).forEach((company: any) => {
      activities.push({
        id: `company-${company._id}`,
        user: "Système",
        action: company.Verified
          ? "a vérifié l'entreprise"
          : "a enregistré l'entreprise",
        company: company.CompanyInformation?.CompanyName || "Entreprise",
        time: format(new Date(company.createdAt), "dd/MM/yyyy à HH:mm", {
          locale: fr,
        }),
        avatar: "/placeholder.svg?height=32&width=32",
        type: "company",
      });
    });
  }

  // Add recent documents
  if (documentsData?.data) {
    documentsData.data.slice(0, 2).forEach((document: any) => {
      activities.push({
        id: `document-${document._id}`,
        user: "Système",
        action: document.Validated
          ? "a validé le document"
          : "a reçu un nouveau document",
        company: document.Title || "Document",
        time: format(new Date(document.createdAt), "dd/MM/yyyy à HH:mm", {
          locale: fr,
        }),
        avatar: "/placeholder.svg?height=32&width=32",
        type: "document",
      });
    });
  }

  // Sort by most recent and take top 6
  const sortedActivities = activities
    .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())
    .slice(0, 6);

  if (sortedActivities.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">Aucune activité récente</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {sortedActivities.map((activity) => (
        <div key={activity.id} className="flex items-center space-x-4">
          <Avatar className="h-8 w-8">
            <AvatarImage
              src={activity.avatar ?? "/placeholder.svg"}
              alt={activity.user}
            />
            <AvatarFallback>
              {activity.user
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-1">
            <p className="text-sm font-medium leading-none">
              <span className="font-semibold">{activity.user}</span>{" "}
              {activity.action}
            </p>
            <p className="text-sm text-muted-foreground">
              {activity.company && `${activity.company} • `}
              {activity.time}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
