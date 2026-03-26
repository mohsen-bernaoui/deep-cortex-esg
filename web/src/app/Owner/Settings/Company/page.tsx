import type React from "react";

import { useState, useEffect } from "react";
import { useCompanySelection } from "@/Hooks/Utility/use-Company-Selection";

import type { CompanyInformation } from "@/Types/Company/Company Information/Company Information";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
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
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle, Save } from "lucide-react";
import { useToast } from "@/Hooks/Ui/use-toast";
import CompanySettingsSkeleton from "./Skeleton/company-settings-skeleton";
import {
  useCompanySettings,
  useUpdateCompanySettings,
} from "@/Hooks/Service/Owner/Use-Company";

const companyTypes = ["NGO", "Company", "Startup"] as const;

export default function CompanySettingsPage() {
  const { selectedCompanyId, isLoading: isCompanyLoading } =
    useCompanySelection();
  const { data: companyInfo, isLoading: isSettingsLoading } =
    useCompanySettings(selectedCompanyId);
  const { mutate: updateSettings, isLoading: isUpdating } =
    useUpdateCompanySettings();
  const { toast } = useToast();

  const [formData, setFormData] = useState<Partial<CompanyInformation>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Initialize form data when company info is loaded
  useEffect(() => {
    if (companyInfo) {
      setFormData(companyInfo);
    }
  }, [companyInfo]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      CompanyAddress: {
        ...prev.CompanyAddress,
        [name]: value,
      },
    }));

    // Clear error for this field
    if (errors[`CompanyAddress.${name}`]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[`CompanyAddress.${name}`];
        return newErrors;
      });
    }
  };

  const handleCompanyTypeChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      CompanyType: value as (typeof companyTypes)[number],
    }));
  };

  const handleSectorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const sectors = e.target.value
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    setFormData((prev) => ({
      ...prev,
      CompanySectorOfActivity: sectors,
    }));
  };

  const handleFounderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const founders = e.target.value
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    setFormData((prev) => ({
      ...prev,
      CompanyFounderName: founders,
    }));
  };

  const handleSpecialitiesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const specialities = e.target.value
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    setFormData((prev) => ({
      ...prev,
      CompanySpecialities: specialities,
    }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.CompanyName) {
      newErrors.CompanyName = "Le nom de l'entreprise est requis";
    }

    if (!formData.CompanyEmail) {
      newErrors.CompanyEmail = "L'email de l'entreprise est requis";
    } else if (!/\S+@\S+\.\S+/.test(formData.CompanyEmail)) {
      newErrors.CompanyEmail = "Format d'email invalide";
    }

    if (!formData.CompanyPhone) {
      newErrors.CompanyPhone = "Le numéro de téléphone est requis";
    }

    if (!formData.CompanyWebsite) {
      newErrors.CompanyWebsite = "Le site web est requis";
    }

    if (!formData.CompanyType) {
      newErrors.CompanyType = "Le type d'entreprise est requis";
    }

    if (!formData.CompanyAddress?.CompanyCountry) {
      newErrors["CompanyAddress.CompanyCountry"] = "Le pays est requis";
    }

    if (!formData.CompanyAddress?.CompanyCity) {
      newErrors["CompanyAddress.CompanyCity"] = "La ville est requise";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast({
        title: "Erreur de validation",
        description: "Veuillez corriger les erreurs dans le formulaire",
        variant: "destructive",
      });
      return;
    }

    if (!selectedCompanyId) {
      toast({
        title: "Erreur",
        description: "ID d'entreprise manquant",
        variant: "destructive",
      });
      return;
    }

    updateSettings(
      {
        companyId: selectedCompanyId,
        data: formData as CompanyInformation,
      },
      {
        onSuccess: () => {
          toast({
            title: "Succès",
            description: "Les paramètres de l'entreprise ont été mis à jour",
            variant: "default",
          });
        },
        onError: () => {
          toast({
            title: "Erreur",
            description:
              "Une erreur est survenue lors de la mise à jour des paramètres",
            variant: "destructive",
          });
        },
      }
    );
  };

  const isLoading = isCompanyLoading || isSettingsLoading;

  if (isCompanyLoading) {
    return <CompanySettingsSkeleton />;
  }

  return (
    <div className=" mx-auto py-8 px-4 md:px-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Paramètres de l'entreprise
          </h1>
          <p className="text-muted-foreground mt-1">
            Gérez les informations et les paramètres de votre entreprise
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <Tabs defaultValue="general" className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="general">Informations générales</TabsTrigger>
            <TabsTrigger value="contact">Contact</TabsTrigger>
            <TabsTrigger value="address">Adresse</TabsTrigger>
            <TabsTrigger value="social">Réseaux sociaux</TabsTrigger>
          </TabsList>

          <TabsContent value="general">
            <Card>
              <CardHeader>
                <CardTitle>Informations générales</CardTitle>
                <CardDescription>
                  Informations de base sur votre entreprise
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {isSettingsLoading ? (
                  <div className="space-y-4">
                    <Skeleton className="h-4 w-[100px]" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-4 w-[100px]" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-4 w-[100px]" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                ) : (
                  <>
                    <div className="grid gap-2">
                      <Label htmlFor="CompanyName">
                        Nom de l'entreprise{" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="CompanyName"
                        name="CompanyName"
                        value={formData.CompanyName || ""}
                        onChange={handleInputChange}
                        placeholder="Nom de l'entreprise"
                      />
                      {errors.CompanyName && (
                        <p className="text-sm text-destructive flex items-center mt-1">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.CompanyName}
                        </p>
                      )}
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="CompanyType">
                        Type d'entreprise{" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <Select
                        value={formData.CompanyType}
                        onValueChange={handleCompanyTypeChange}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionnez un type" />
                        </SelectTrigger>
                        <SelectContent>
                          {companyTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.CompanyType && (
                        <p className="text-sm text-destructive flex items-center mt-1">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.CompanyType}
                        </p>
                      )}
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="CompanyDescription">
                        Description de l'entreprise
                      </Label>
                      <Textarea
                        id="CompanyDescription"
                        name="CompanyDescription"
                        value={formData.CompanyDescription || ""}
                        onChange={handleInputChange}
                        placeholder="Description de votre entreprise"
                        rows={4}
                      />
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="CompanyFounded">Date de fondation</Label>
                      <Input
                        id="CompanyFounded"
                        name="CompanyFounded"
                        type="date"
                        value={
                          formData.CompanyFounded
                            ? new Date(formData.CompanyFounded)
                                .toISOString()
                                .split("T")[0]
                            : ""
                        }
                        onChange={handleInputChange}
                      />
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="CompanyFounderName">
                        Fondateurs (séparés par des virgules)
                      </Label>
                      <Input
                        id="CompanyFounderName"
                        name="CompanyFounderName"
                        value={formData.CompanyFounderName?.join(", ") || ""}
                        onChange={handleFounderChange}
                        placeholder="Nom des fondateurs"
                      />
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="CompanySectorOfActivity">
                        Secteurs d'activité (séparés par des virgules)
                      </Label>
                      <Input
                        id="CompanySectorOfActivity"
                        name="CompanySectorOfActivity"
                        value={
                          formData.CompanySectorOfActivity?.join(", ") || ""
                        }
                        onChange={handleSectorChange}
                        placeholder="Secteurs d'activité"
                      />
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="CompanySpecialities">
                        Spécialités (séparées par des virgules)
                      </Label>
                      <Input
                        id="CompanySpecialities"
                        name="CompanySpecialities"
                        value={formData.CompanySpecialities?.join(", ") || ""}
                        onChange={handleSpecialitiesChange}
                        placeholder="Spécialités"
                      />
                    </div>
                  </>
                )}
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" type="button">
                  Annuler
                </Button>
                <Button type="submit" disabled={isUpdating}>
                  {isUpdating ? (
                    <>Enregistrement...</>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Enregistrer
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="contact">
            <Card>
              <CardHeader>
                <CardTitle>Informations de contact</CardTitle>
                <CardDescription>
                  Coordonnées de votre entreprise
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {isSettingsLoading ? (
                  <div className="space-y-4">
                    <Skeleton className="h-4 w-[100px]" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-4 w-[100px]" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-4 w-[100px]" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                ) : (
                  <>
                    <div className="grid gap-2">
                      <Label htmlFor="CompanyEmail">
                        Email <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="CompanyEmail"
                        name="CompanyEmail"
                        value={formData.CompanyEmail || ""}
                        onChange={handleInputChange}
                        placeholder="email@entreprise.com"
                      />
                      {errors.CompanyEmail && (
                        <p className="text-sm text-destructive flex items-center mt-1">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.CompanyEmail}
                        </p>
                      )}
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="CompanyPhone">
                        Téléphone <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="CompanyPhone"
                        name="CompanyPhone"
                        type="tel"
                        value={formData.CompanyPhone?.toString() || ""}
                        onChange={handleInputChange}
                        placeholder="+33 1 23 45 67 89"
                      />
                      {errors.CompanyPhone && (
                        <p className="text-sm text-destructive flex items-center mt-1">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.CompanyPhone}
                        </p>
                      )}
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="CompanyWebsite">
                        Site web <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="CompanyWebsite"
                        name="CompanyWebsite"
                        value={formData.CompanyWebsite || ""}
                        onChange={handleInputChange}
                        placeholder="https://www.entreprise.com"
                      />
                      {errors.CompanyWebsite && (
                        <p className="text-sm text-destructive flex items-center mt-1">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.CompanyWebsite}
                        </p>
                      )}
                    </div>
                  </>
                )}
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" type="button">
                  Annuler
                </Button>
                <Button type="submit" disabled={isUpdating}>
                  {isUpdating ? (
                    <>Enregistrement...</>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Enregistrer
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="address">
            <Card>
              <CardHeader>
                <CardTitle>Adresse</CardTitle>
                <CardDescription>
                  Adresse physique de votre entreprise
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {isSettingsLoading ? (
                  <div className="space-y-4">
                    <Skeleton className="h-4 w-[100px]" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-4 w-[100px]" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-4 w-[100px]" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                ) : (
                  <>
                    <div className="grid gap-2">
                      <Label htmlFor="CompanyStreet">Rue</Label>
                      <Input
                        id="CompanyStreet"
                        name="CompanyStreet"
                        value={formData.CompanyAddress?.CompanyStreet || ""}
                        onChange={handleAddressChange}
                        placeholder="123 rue de l'Exemple"
                      />
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="CompanyCity">
                        Ville <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="CompanyCity"
                        name="CompanyCity"
                        value={formData.CompanyAddress?.CompanyCity || ""}
                        onChange={handleAddressChange}
                        placeholder="Paris"
                      />
                      {errors["CompanyAddress.CompanyCity"] && (
                        <p className="text-sm text-destructive flex items-center mt-1">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors["CompanyAddress.CompanyCity"]}
                        </p>
                      )}
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="CompanyState">Région / État</Label>
                      <Input
                        id="CompanyState"
                        name="CompanyState"
                        value={formData.CompanyAddress?.CompanyState || ""}
                        onChange={handleAddressChange}
                        placeholder="Île-de-France"
                      />
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="CompanyZipCode">Code postal</Label>
                      <Input
                        id="CompanyZipCode"
                        name="CompanyZipCode"
                        value={
                          formData.CompanyAddress?.CompanyZipCode?.toString() ||
                          ""
                        }
                        onChange={handleAddressChange}
                        placeholder="75001"
                      />
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="CompanyCountry">
                        Pays <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="CompanyCountry"
                        name="CompanyCountry"
                        value={formData.CompanyAddress?.CompanyCountry || ""}
                        onChange={handleAddressChange}
                        placeholder="France"
                      />
                      {errors["CompanyAddress.CompanyCountry"] && (
                        <p className="text-sm text-destructive flex items-center mt-1">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors["CompanyAddress.CompanyCountry"]}
                        </p>
                      )}
                    </div>
                  </>
                )}
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" type="button">
                  Annuler
                </Button>
                <Button type="submit" disabled={isUpdating}>
                  {isUpdating ? (
                    <>Enregistrement...</>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Enregistrer
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="social">
            <Card>
              <CardHeader>
                <CardTitle>Réseaux sociaux</CardTitle>
                <CardDescription>
                  Liens vers les profils de réseaux sociaux de votre entreprise
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {isSettingsLoading ? (
                  <div className="space-y-4">
                    <Skeleton className="h-4 w-[100px]" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-4 w-[100px]" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-4 w-[100px]" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                ) : (
                  <>
                    <div className="grid gap-2">
                      <Label htmlFor="CompanyLinkedin">LinkedIn</Label>
                      <Input
                        id="CompanyLinkedin"
                        name="CompanyLinkedin"
                        value={formData.CompanyLinkedin || ""}
                        onChange={handleInputChange}
                        placeholder="https://www.linkedin.com/company/votre-entreprise"
                      />
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="CompanyTwitter">Twitter</Label>
                      <Input
                        id="CompanyTwitter"
                        name="CompanyTwitter"
                        value={formData.CompanyTwitter || ""}
                        onChange={handleInputChange}
                        placeholder="https://twitter.com/votre-entreprise"
                      />
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="CompanyFacebook">Facebook</Label>
                      <Input
                        id="CompanyFacebook"
                        name="CompanyFacebook"
                        value={formData.CompanyFacebook || ""}
                        onChange={handleInputChange}
                        placeholder="https://www.facebook.com/votre-entreprise"
                      />
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="CompanyInstagram">Instagram</Label>
                      <Input
                        id="CompanyInstagram"
                        name="CompanyInstagram"
                        value={formData.CompanyInstagram || ""}
                        onChange={handleInputChange}
                        placeholder="https://www.instagram.com/votre-entreprise"
                      />
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="CompanyYoutube">YouTube</Label>
                      <Input
                        id="CompanyYoutube"
                        name="CompanyYoutube"
                        value={formData.CompanyYoutube || ""}
                        onChange={handleInputChange}
                        placeholder="https://www.youtube.com/c/votre-entreprise"
                      />
                    </div>
                  </>
                )}
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" type="button">
                  Annuler
                </Button>
                <Button type="submit" disabled={isUpdating}>
                  {isUpdating ? (
                    <>Enregistrement...</>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Enregistrer
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </form>
    </div>
  );
}
