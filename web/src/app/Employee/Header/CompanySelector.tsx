import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CompanyInformation } from "@/Types/Company/Company Information/Company Information";

interface CompanySelectorProps {
  readonly company: CompanyInformation;
}

function CompanySelector({ company }: CompanySelectorProps) {
  return (
    <div className="flex items-center gap-3 px-3 py-2">
      <Avatar className="h-8 w-8">
        <AvatarImage
          src={`https://api.dicebear.com/6.x/initials/svg?seed=${company?.CompanyName}&backgroundColor=00C000&radius=20`}
          alt={company?.CompanyName}
        />
        <AvatarFallback>
          {company?.CompanyName?.charAt(0) || "C"}
        </AvatarFallback>
      </Avatar>
      <span className="font-medium text-slate-700">{company?.CompanyName}</span>
    </div>
  );
}

export default CompanySelector;
