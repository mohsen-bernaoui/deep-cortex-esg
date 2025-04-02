import type React from "react";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UserId } from "@/LocalStorageUtils/Local Storage Utils";
import { useCreateCompany } from "@/Hooks/Service/Pending/Use-Company";
import { CompanyInformation } from "@/Types/Company/Company Information/Company Information";

export default function AddCompany() {
  const userId = UserId() as string;
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("company");
  const { mutate: createCompany } = useCreateCompany(userId);
  // Company Information
  const [companyName, setCompanyName] = useState("");
  const [companyEmail, setCompanyEmail] = useState("");
  const [companyPhone, setCompanyPhone] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [companyType, setCompanyType] = useState<"NGO" | "Company" | "Startup">(
    "Company"
  );
  const [sectorOfActivity, setSectorOfActivity] = useState("");
  const [companyDescription, setCompanyDescription] = useState("");
  const [foundedDate, setFoundedDate] = useState("");
  const [founderName, setFounderName] = useState("");

  // Address
  const [country, setCountry] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [street, setStreet] = useState("");

  // Owner Information
  const [companyOwnerEmail, setCompanyOwnerEmail] = useState("");
  const [occupation, setOccupation] = useState("");
  const [linkedInProfile, setLinkedInProfile] = useState("");
  const [userDescription, setUserDescription] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const companyData = {
      CompanyName: companyName,
      CompanyEmail: String(companyEmail),
      CompanyPhone: Number(companyPhone),
      CompanyWebsite: companyWebsite,
      CompanyAddress: {
        CompanyCountry: country,
        CompanyState: state,
        CompanyCity: city,
        CompanyZipCode: Number(zipCode),
        CompanyStreet: street,
      },
      CompanyType: companyType,
      CompanySectorOfActivity: sectorOfActivity.split(",").map((s) => s.trim()),
      CompanyFounded: new Date(foundedDate),
      CompanyFounderName: founderName.split(",").map((s) => s.trim()),
      CompanyDescription: companyDescription,
    };

    const ownerData = {
      CompanyEmail: companyOwnerEmail,
      Occupation: occupation,
      LinkedInProfile: linkedInProfile,
      UserDescription: userDescription,
      OwnerShip: true,
    };

    createCompany({ companyData: { ...companyData } as Partial<CompanyInformation>, ownerAttributes: ownerData });
  };

  return (
    <main className="flex-1 bg-background">
      <div className="container mx-auto py-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-2xl font-bold mb-6">
            Créer une nouvelle entreprise
          </h1>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="company">
                Informations de l&apos;entreprise
              </TabsTrigger>
              <TabsTrigger value="owner">
                Informations du propriétaire
              </TabsTrigger>
            </TabsList>

            <form onSubmit={handleSubmit}>
              <TabsContent value="company" className="space-y-6 mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Informations générales</CardTitle>
                    <CardDescription>
                      Entrez les informations de base de votre entreprise
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="companyName">
                        Nom de l&apos;entreprise{" "}
                        <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="companyName"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="companyEmail">
                          Email <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="companyEmail"
                          type="email"
                          value={companyEmail}
                          onChange={(e) => setCompanyEmail(e.target.value)}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="companyPhone">
                          Téléphone <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="companyPhone"
                          type="tel"
                          value={companyPhone}
                          onChange={(e) => setCompanyPhone(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="companyWebsite">Site web</Label>
                      <Input
                        id="companyWebsite"
                        type="url"
                        value={companyWebsite}
                        onChange={(e) => setCompanyWebsite(e.target.value)}
                        placeholder="https://"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="companyType">
                          Type d&apos;entreprise{" "}
                          <span className="text-red-500">*</span>
                        </Label>
                        <Select
                          value={companyType}
                          onValueChange={(
                            value: "NGO" | "Company" | "Startup"
                          ) => setCompanyType(value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner un type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Company">Entreprise</SelectItem>
                            <SelectItem value="Startup">Startup</SelectItem>
                            <SelectItem value="NGO">ONG</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="sectorOfActivity">
                          Secteur d&apos;activité{" "}
                          <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="sectorOfActivity"
                          value={sectorOfActivity}
                          onChange={(e) => setSectorOfActivity(e.target.value)}
                          placeholder="Technologie, Finance, etc."
                          required
                        />
                        <p className="text-xs text-muted-foreground">
                          Séparez plusieurs secteurs par des virgules
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="foundedDate">
                          Date de création{" "}
                          <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="foundedDate"
                          type="date"
                          value={foundedDate}
                          onChange={(e) => setFoundedDate(e.target.value)}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="founderName">
                          Nom(s) du/des fondateur(s){" "}
                          <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="founderName"
                          value={founderName}
                          onChange={(e) => setFounderName(e.target.value)}
                          required
                        />
                        <p className="text-xs text-muted-foreground">
                          Séparez plusieurs noms par des virgules
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="companyDescription">
                        Description <span className="text-red-500">*</span>
                      </Label>
                      <Textarea
                        id="companyDescription"
                        value={companyDescription}
                        onChange={(e) => setCompanyDescription(e.target.value)}
                        rows={5}
                        required
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Adresse</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="country">
                          Pays <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="country"
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="state">
                          Région/État <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="state"
                          value={state}
                          onChange={(e) => setState(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="city">
                          Ville <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="city"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="zipCode">
                          Code postal <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="zipCode"
                          value={zipCode}
                          onChange={(e) => setZipCode(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="street">
                        Adresse <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="street"
                        value={street}
                        onChange={(e) => setStreet(e.target.value)}
                        required
                      />
                    </div>
                  </CardContent>
                </Card>

                <div className="flex justify-end">
                  <Button type="button" onClick={() => setActiveTab("owner")}>
                    Continuer
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="owner" className="space-y-6 mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Informations du propriétaire</CardTitle>
                    <CardDescription>
                      En tant que créateur, vous serez enregistré comme
                      propriétaire de cette entreprise
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="companyOwnerEmail">
                        Email professionnel
                      </Label>
                      <Input
                        id="companyOwnerEmail"
                        type="email"
                        value={companyOwnerEmail}
                        onChange={(e) => setCompanyOwnerEmail(e.target.value)}
                        placeholder="votre.email@entreprise.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="occupation">
                        Poste <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="occupation"
                        value={occupation}
                        onChange={(e) => setOccupation(e.target.value)}
                        placeholder="Ex: PDG, Directeur, etc."
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="linkedInProfile">Profil LinkedIn</Label>
                      <Input
                        id="linkedInProfile"
                        value={linkedInProfile}
                        onChange={(e) => setLinkedInProfile(e.target.value)}
                        placeholder="https://linkedin.com/in/votre-profil"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="userDescription">
                        Description <span className="text-red-500">*</span>
                      </Label>
                      <Textarea
                        id="userDescription"
                        value={userDescription}
                        onChange={(e) => setUserDescription(e.target.value)}
                        rows={4}
                        placeholder="Décrivez brièvement votre rôle et votre expérience"
                        required
                      />
                    </div>
                  </CardContent>
                </Card>

                <div className="flex justify-between">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setActiveTab("company")}
                  >
                    Retour
                  </Button>
                  <div className="space-x-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => navigate("/companies")}
                    >
                      Annuler
                    </Button>
                    <Button type="submit">Créer l&apos;entreprise</Button>
                  </div>
                </div>
              </TabsContent>
            </form>
          </Tabs>
        </div>
      </div>
    </main>
  );
}
