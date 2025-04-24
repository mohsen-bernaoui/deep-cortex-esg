import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";
import { Building2, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { CompanyInformation } from "@/Types/Company/Company Information/Company Information";
import { useEffect } from "react";
import { Link } from "react-router-dom";
interface CompanySelectorProps {
  readonly companies: CompanyInformation[];
  readonly selectedCompanyId: string | null;
  readonly setSelectedCompanyId: (CompanyId: string) => void;
}

function CompanySelector({
  companies,
  selectedCompanyId,
  setSelectedCompanyId,
}: CompanySelectorProps) {
  // Find the selected company or default to first company
  const selectedCompanyData =
    companies.find((company) => company.CompanyId === selectedCompanyId) ||
    companies[0];

  // Set default company if none is selected
  useEffect(() => {
    if (companies.length > 0 && !selectedCompanyId) {
      setSelectedCompanyId(companies[0].CompanyId as string);
    }
  }, [companies, selectedCompanyId, setSelectedCompanyId]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="flex items-center gap-3 px-3 py-2  transition-colors duration-200 "
        >
          <Avatar className="h-8 w-8">
            <AvatarImage
              src={`https://api.dicebear.com/6.x/initials/svg?seed=${selectedCompanyData?.CompanyName}&backgroundColor=00C000&radius=20`}
              alt={selectedCompanyData?.CompanyName}
            />
            <AvatarFallback>{selectedCompanyData?.CompanyName}</AvatarFallback>
          </Avatar>
          <span className="font-medium text-slate-700">
            {selectedCompanyData?.CompanyName}
          </span>
          <ChevronDown className="h-4 w-4 text-slate-500" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-[280px]">
        <DropdownMenuLabel className="font-normal text-slate-500">
          Mes entreprises
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {companies.map((company) => (
          <DropdownMenuItem
            key={company.CompanyId}
            onClick={() => setSelectedCompanyId(company.CompanyId as string)}
            className="py-2 cursor-pointer"
          >
            <motion.div
              className="flex items-center gap-3 w-full"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Avatar className="h-8 w-8">
                <AvatarImage
                  src={`https://api.dicebear.com/6.x/initials/svg?seed=${company?.CompanyName}&backgroundColor=00C000&radius=20`}
                  alt={company.CompanyName}
                />
                <AvatarFallback>{company.CompanyName}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="font-medium text-slate-700">
                  {company.CompanyName}
                </span>
              </div>
            </motion.div>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem className="py-2 cursor-pointer">
          <Link to="/owner/management/add-company">
            <Button
              variant="ghost"
              className="w-full justify-start p-0 h-auto font-normal text-blue-600 hover:text-blue-700  transition-colors duration-200"
            >
              <Building2 className="mr-2 h-4 w-4" />
              Ajouter une entreprise
            </Button>
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
export default CompanySelector;
