import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const activities = [
  {
    id: 1,
    user: "Marie Dubois",
    action: "a créé un nouvel utilisateur",
    time: "Il y a 2 minutes",
    avatar: "/placeholder.svg",
  },
  {
    id: 2,
    user: "Jean Martin",
    action: "a mis à jour les permissions",
    time: "Il y a 15 minutes",
    avatar: "/placeholder.svg",
  },
  {
    id: 3,
    user: "Sophie Bernard",
    action: "a archivé un administrateur",
    time: "Il y a 1 heure",
    avatar: "/placeholder.svg",
  },
  {
    id: 4,
    user: "Pierre Durand",
    action: "a ajouté une nouvelle entreprise",
    time: "Il y a 2 heures",
    avatar: "/placeholder.svg",
  },
];

export function RecentActivity() {
  return (
    <div className="space-y-4">
      {activities.map((activity) => (
        <div key={activity.id} className="flex items-center space-x-4">
          <Avatar className="h-8 w-8">
            <AvatarImage
              src={activity.avatar || "/placeholder.svg"}
              alt={activity.user}
            />
            <AvatarFallback>
              {activity.user
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-1">
            <p className="text-sm">
              <span className="font-medium">{activity.user}</span>{" "}
              {activity.action}
            </p>
            <p className="text-xs text-muted-foreground">{activity.time}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
