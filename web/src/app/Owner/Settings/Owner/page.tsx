import type React from "react";

import { useState, useEffect } from "react";
import { useCompanySelection } from "@/Hooks/Utility/use-Company-Selection";

import type { Owner } from "@/Types/Company/Roles/Owner";
import type { UserInformation } from "@/Types/User/UserInformation";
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
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle, Save } from "lucide-react";
import { useToast } from "@/Hooks/Ui/use-toast";
import OwnerSettingsSkeleton from "./Skeletons/owner-settings-skeleton";
import { useOwnerSettings } from "@/Hooks/Service/Owner/Use-Owner-Security";
import { useUpdateOwnerSettings } from "@/Hooks/Service/Owner/Use-Owner";
import { useSelector } from "react-redux";

export default function OwnerSettingsPage() {
  const {
    selectedCompanyId,
    userId,
    isLoading: isCompanyLoading,
  } = useCompanySelection();
  const userInformation = useSelector(
    (state) => state.UserInformation.userInformation
  );
  const owner = useSelector((state) => state.Owner.owners);
  const { data: ownerData, isLoading: isSettingsLoading } = useOwnerSettings(
    userId,
    selectedCompanyId
  );
  const { mutate: updateSettings, isLoading: isUpdating } =
    useUpdateOwnerSettings();
  const { toast } = useToast();

  const [ownerFormData, setOwnerFormData] = useState<Partial<Owner>>(owner || {});
  const [userFormData, setUserFormData] = useState<Partial<UserInformation>>(
    userInformation || {}
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Initialize form data when owner info is loaded
  useEffect(() => {
    if (ownerData) {
      setOwnerFormData(ownerData.owner || {});
      setUserFormData(ownerData.userInfo || {});
    }
  }, [ownerData]);

  const handleOwnerInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setOwnerFormData((prev) => ({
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

  const handleUserInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setUserFormData((prev) => ({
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
    setUserFormData((prev) => ({
      ...prev,
      Address: {
        ...prev.Address,
        [name]: value,
      },
    }));

    // Clear error for this field
    if (errors[`Address.${name}`]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[`Address.${name}`];
        return newErrors;
      });
    }
  };

  const handleGenderChange = (value: string) => {
    setUserFormData((prev) => ({
      ...prev,
      Gender: value as "Male" | "Female",
    }));
  };

  const validateForm = (formType: "owner" | "personal") => {
    const newErrors: Record<string, string> = {};

    if (formType === "owner") {
      if (!ownerFormData.CompanyEmail) {
        newErrors.CompanyEmail = "L'email professionnel est requis";
      } else if (!/\S+@\S+\.\S+/.test(ownerFormData.CompanyEmail)) {
        newErrors.CompanyEmail = "Format d'email invalide";
      }

      if (!ownerFormData.Occupation) {
        newErrors.Occupation = "Le poste est requis";
      }
    } else {
      if (!userFormData.Firstname) {
        newErrors.Firstname = "Le prénom est requis";
      }

      if (!userFormData.Lastname) {
        newErrors.Lastname = "Le nom est requis";
      }

      if (!userFormData.PhoneNumber) {
        newErrors.PhoneNumber = "Le numéro de téléphone est requis";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmitOwner = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm("owner")) {
      toast({
        title: "Erreur de validation",
        description: "Veuillez corriger les erreurs dans le formulaire",
        variant: "destructive",
      });
      return;
    }

    if (!userId || !selectedCompanyId) {
      toast({
        title: "Erreur",
        description: "ID utilisateur ou entreprise manquant",
        variant: "destructive",
      });
      return;
    }

    updateSettings(
      {
        userId,
        companyId: selectedCompanyId,
        data: {
          owner: ownerFormData as Owner,
        },
      },
      {
        onSuccess: () => {
          toast({
            title: "Succès",
            description:
              "Les informations professionnelles ont été mises à jour",
            variant: "default",
          });
        },
        onError: () => {
          toast({
            title: "Erreur",
            description:
              "Une erreur est survenue lors de la mise à jour des informations",
            variant: "destructive",
          });
        },
      }
    );
  };

  const handleSubmitPersonal = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm("personal")) {
      toast({
        title: "Erreur de validation",
        description: "Veuillez corriger les erreurs dans le formulaire",
        variant: "destructive",
      });
      return;
    }

    if (!userId) {
      toast({
        title: "Erreur",
        description: "ID utilisateur manquant",
        variant: "destructive",
      });
      return;
    }

    updateSettings(
      {
        userId,
        companyId: selectedCompanyId as string,
        data: {
          userInfo: userFormData as UserInformation,
        },
      },
      {
        onSuccess: () => {
          toast({
            title: "Succès",
            description: "Les informations personnelles ont été mises à jour",
            variant: "default",
          });
        },
        onError: () => {
          toast({
            title: "Erreur",
            description:
              "Une erreur est survenue lors de la mise à jour des informations",
            variant: "destructive",
          });
        },
      }
    );
  };

  const isLoading = isCompanyLoading || isSettingsLoading;

  if (isCompanyLoading) {
    return <OwnerSettingsSkeleton />;
  }

  return (
    <div className=" mx-auto py-8 px-4 md:px-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Paramètres du profil
          </h1>
          <p className="text-muted-foreground mt-1">
            Gérez vos informations personnelles et professionnelles
          </p>
        </div>
      </div>

      <Tabs defaultValue="professional" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="professional">
            Informations professionnelles
          </TabsTrigger>
          <TabsTrigger value="personal">Informations personnelles</TabsTrigger>
        </TabsList>

        <TabsContent value="professional">
          <form onSubmit={handleSubmitOwner}>
            <Card>
              <CardHeader>
                <CardTitle>Informations professionnelles</CardTitle>
                <CardDescription>
                  Vos informations en tant que propriétaire de l'entreprise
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
                        Email professionnel{" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="CompanyEmail"
                        name="CompanyEmail"
                        value={ownerFormData.CompanyEmail || ""}
                        onChange={handleOwnerInputChange}
                        placeholder="prenom.nom@entreprise.com"
                      />
                      {errors.CompanyEmail && (
                        <p className="text-sm text-destructive flex items-center mt-1">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.CompanyEmail}
                        </p>
                      )}
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="Occupation">
                        Poste <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="Occupation"
                        name="Occupation"
                        value={ownerFormData.Occupation || ""}
                        onChange={handleOwnerInputChange}
                        placeholder="Directeur Général"
                      />
                      {errors.Occupation && (
                        <p className="text-sm text-destructive flex items-center mt-1">
                          <AlertCircle className="h-4 w-4 mr-1" />
                          {errors.Occupation}
                        </p>
                      )}
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="LinkedInProfile">Profil LinkedIn</Label>
                      <Input
                        id="LinkedInProfile"
                        name="LinkedInProfile"
                        value={ownerFormData.LinkedInProfile || ""}
                        onChange={handleOwnerInputChange}
                        placeholder="https://www.linkedin.com/in/votre-profil"
                      />
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="UserDescription">
                        Description professionnelle
                      </Label>
                      <Textarea
                        id="UserDescription"
                        name="UserDescription"
                        value={ownerFormData.UserDescription || ""}
                        onChange={handleOwnerInputChange}
                        placeholder="Décrivez votre parcours professionnel et vos compétences"
                        rows={4}
                      />
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="DateOfEmployment">
                        Date d'entrée en fonction
                      </Label>
                      <Input
                        id="DateOfEmployment"
                        name="DateOfEmployment"
                        type="date"
                        value={
                          ownerFormData.DateOfEmployment
                            ? new Date(ownerFormData.DateOfEmployment)
                                .toISOString()
                                .split("T")[0]
                            : ""
                        }
                        onChange={handleOwnerInputChange}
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
          </form>
        </TabsContent>

        <TabsContent value="personal">
          <form onSubmit={handleSubmitPersonal}>
            <Card>
              <CardHeader>
                <CardTitle>Informations personnelles</CardTitle>
                <CardDescription>Vos informations personnelles</CardDescription>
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
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="Firstname">
                          Prénom <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="Firstname"
                          name="Firstname"
                          value={userFormData.Firstname || ""}
                          onChange={handleUserInputChange}
                          placeholder="Prénom"
                        />
                        {errors.Firstname && (
                          <p className="text-sm text-destructive flex items-center mt-1">
                            <AlertCircle className="h-4 w-4 mr-1" />
                            {errors.Firstname}
                          </p>
                        )}
                      </div>

                      <div className="grid gap-2">
                        <Label htmlFor="Lastname">
                          Nom <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="Lastname"
                          name="Lastname"
                          value={userFormData.Lastname || ""}
                          onChange={handleUserInputChange}
                          placeholder="Nom"
                        />
                        {errors.Lastname && (
                          <p className="text-sm text-destructive flex items-center mt-1">
                            <AlertCircle className="h-4 w-4 mr-1" />
                            {errors.Lastname}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="PhoneNumber">
                          Téléphone <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="PhoneNumber"
                          name="PhoneNumber"
                          value={userFormData.PhoneNumber || ""}
                          onChange={handleUserInputChange}
                          placeholder="+33 6 12 34 56 78"
                        />
                        {errors.PhoneNumber && (
                          <p className="text-sm text-destructive flex items-center mt-1">
                            <AlertCircle className="h-4 w-4 mr-1" />
                            {errors.PhoneNumber}
                          </p>
                        )}
                      </div>

                      <div className="grid gap-2">
                        <Label htmlFor="Gender">Genre</Label>
                        <Select
                          value={userFormData.Gender}
                          onValueChange={handleGenderChange}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionnez un genre" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Male">Homme</SelectItem>
                            <SelectItem value="Female">Femme</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="Dateofbirth">Date de naissance</Label>
                      <Input
                        id="Dateofbirth"
                        name="Dateofbirth"
                        type="date"
                        value={
                          userFormData.Dateofbirth
                            ? new Date(userFormData.Dateofbirth)
                                .toISOString()
                                .split("T")[0]
                            : ""
                        }
                        onChange={handleUserInputChange}
                      />
                    </div>

                    <Separator />

                    <h3 className="text-lg font-medium">Adresse</h3>

                    <div className="grid gap-2">
                      <Label htmlFor="Street">Rue</Label>
                      <Input
                        id="Street"
                        name="Street"
                        value={userFormData.Address?.Street || ""}
                        onChange={handleAddressChange}
                        placeholder="123 rue de l'Exemple"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="City">Ville</Label>
                        <Input
                          id="City"
                          name="City"
                          value={userFormData.Address?.City || ""}
                          onChange={handleAddressChange}
                          placeholder="Paris"
                        />
                      </div>

                      <div className="grid gap-2">
                        <Label htmlFor="ZipCode">Code postal</Label>
                        <Input
                          id="ZipCode"
                          name="ZipCode"
                          value={userFormData.Address?.ZipCode || ""}
                          onChange={handleAddressChange}
                          placeholder="75001"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="State">Région / État</Label>
                        <Input
                          id="State"
                          name="State"
                          value={userFormData.Address?.State || ""}
                          onChange={handleAddressChange}
                          placeholder="Île-de-France"
                        />
                      </div>

                      <div className="grid gap-2">
                        <Label htmlFor="Country">Pays</Label>
                        <Input
                          id="Country"
                          name="Country"
                          value={userFormData.Address?.Country || ""}
                          onChange={handleAddressChange}
                          placeholder="France"
                        />
                      </div>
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
          </form>
        </TabsContent>
      </Tabs>
    </div>
  );
}
