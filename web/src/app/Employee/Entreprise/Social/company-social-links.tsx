import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  Youtube,
  ExternalLink,
} from "lucide-react";
import { CompanyInformation } from "@/Types/Company/Company Information/Company Information";

interface CompanySocialLinksProps {
  companyInfo: CompanyInformation | null;
}

export default function CompanySocialLinks({
  companyInfo,
}: CompanySocialLinksProps) {
  if (!companyInfo) return null;

  const socialLinks = [
    {
      name: "LinkedIn",
      url: companyInfo.CompanyLinkedin,
      icon: Linkedin,
      color: "bg-[#0077B5]/10 text-[#0077B5] hover:bg-[#0077B5]/20",
    },
    {
      name: "Twitter",
      url: companyInfo.CompanyTwitter,
      icon: Twitter,
      color: "bg-[#1DA1F2]/10 text-[#1DA1F2] hover:bg-[#1DA1F2]/20",
    },
    {
      name: "Facebook",
      url: companyInfo.CompanyFacebook,
      icon: Facebook,
      color: "bg-[#4267B2]/10 text-[#4267B2] hover:bg-[#4267B2]/20",
    },
    {
      name: "Instagram",
      url: companyInfo.CompanyInstagram,
      icon: Instagram,
      color: "bg-[#E1306C]/10 text-[#E1306C] hover:bg-[#E1306C]/20",
    },
    {
      name: "YouTube",
      url: companyInfo.CompanyYoutube,
      icon: Youtube,
      color: "bg-[#FF0000]/10 text-[#FF0000] hover:bg-[#FF0000]/20",
    },
    {
      name: "Site Web",
      url: companyInfo.CompanyWebsite,
      icon: ExternalLink,
      color: "bg-primary/10 text-primary hover:bg-primary/20",
    },
  ].filter((link) => link.url);

  if (socialLinks.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Réseaux sociaux</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-2">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="no-underline"
            >
              <Button
                variant="outline"
                className={`w-full justify-start ${link.color}`}
              >
                <link.icon className="mr-2 h-4 w-4" />
                {link.name}
              </Button>
            </a>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
