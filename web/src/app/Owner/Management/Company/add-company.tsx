import type React from "react";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
import { AlertCircle, Building, Check } from "lucide-react";
import { UserId } from "@/LocalStorageUtils/Local Storage Utils";
import { useCreateCompany } from "@/Hooks/Service/Pending/Use-Company";

export default function AddCompany() {
  const userId = UserId() as string;
  const { mutate: createCompany, isLoading: isSubmitting } = useCreateCompany();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Company Information
    organizationName: "",
    organizationType: "",
    organizationDescription: "",
    sectorOfActivity: "",
    dateOfFoundation: "",
    founderName: "",

    // Contact Information
    email: "",
    phoneNumber: "",
    websiteURL: "",

    // Address
    address: {
      street: "",
      city: "",
      state: "",
      zipCode: "",
      country: "",
    },

    // Owner Information
    ownerAttributes: {
      occupation: "",
      linkedInProfile: "",
      userDescription: "",
    },
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setFormData((prev) => ({
        ...prev,
        [parent]: {
          ...prev[parent as keyof typeof prev],
          [child]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }

    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSelectChange = (name: string, value: string) => {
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

  const validateStep = (stepNumber: number) => {
    const newErrors: Record<string, string> = {};

    if (stepNumber === 1) {
      if (!formData.organizationName) {
        newErrors.organizationName = "Le nom de l'entreprise est requis";
      }

      if (!formData.organizationType) {
        newErrors.organizationType = "Le type d'entreprise est requis";
      }

      if (!formData.organizationDescription) {
        newErrors.organizationDescription =
          "La description de l'entreprise est requise";
      }

      if (!formData.sectorOfActivity) {
        newErrors.sectorOfActivity = "Le secteur d'activité est requis";
      }
    }

    if (stepNumber === 2) {
      if (!formData.email) {
        newErrors.email = "L'email est requis";
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = "Format d'email invalide";
      }

      if (!formData.phoneNumber) {
        newErrors.phoneNumber = "Le numéro de téléphone est requis";
      }

      if (!formData.websiteURL) {
        newErrors.websiteURL = "L'URL du site web est requise";
      }

      if (!formData.address.country) {
        newErrors["address.country"] = "Le pays est requis";
      }

      if (!formData.address.city) {
        newErrors["address.city"] = "La ville est requise";
      }
    }

    if (stepNumber === 3) {
      if (!formData.ownerAttributes.occupation) {
        newErrors["ownerAttributes.occupation"] = "Le poste est requis";
      }

      if (!formData.ownerAttributes.userDescription) {
        newErrors["ownerAttributes.userDescription"] =
          "La description est requise";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(step)) {
      setStep((prev) => prev + 1);
    }
  };

  const handlePrevStep = () => {
    setStep((prev) => prev - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateStep(3)) {
      return;
    }

    // Prepare data for API
    const apiData = {
      ownerId: userId,
      ownerAttributes: formData.ownerAttributes,
      organizationName: formData.organizationName,
      organizationType: formData.organizationType,
      organizationDescription: formData.organizationDescription,
      sectorOfActivity: formData.sectorOfActivity,
      dateOfFoundation: formData.dateOfFoundation,
      founderName: formData.founderName,
      email: formData.email,
      phoneNumber: formData.phoneNumber,
      websiteURL: formData.websiteURL,
      address: formData.address,
    };

    createCompany(apiData);
  };

  return (
    <div className="container mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Ajouter une entreprise
        </h1>
        <p className="text-muted-foreground mt-1">
          Créez une nouvelle entreprise et devenez-en le propriétaire
        </p>
      </div>

      <div className="flex justify-between items-center mb-6">
        <div className="flex space-x-2">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center ${
              step >= 1
                ? "bg-green-100 text-green-700"
                : "bg-gray-100 text-gray-500"
            }`}
          >
            {step > 1 ? <Check className="h-5 w-5" /> : "1"}
          </div>
          <div
            className={`w-24 h-1 mt-5 ${
              step >= 2 ? "bg-green-200" : "bg-gray-200"
            }`}
          ></div>
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center ${
              step >= 2
                ? "bg-green-100 text-green-700"
                : "bg-gray-100 text-gray-500"
            }`}
          >
            {step > 2 ? <Check className="h-5 w-5" /> : "2"}
          </div>
          <div
            className={`w-24 h-1 mt-5 ${
              step >= 3 ? "bg-green-200" : "bg-gray-200"
            }`}
          ></div>
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center ${
              step >= 3
                ? "bg-green-100 text-green-700"
                : "bg-gray-100 text-gray-500"
            }`}
          >
            3
          </div>
        </div>
        <div className="text-sm text-muted-foreground">Étape {step} sur 3</div>
      </div>

      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle>Informations de l'entreprise</CardTitle>
              <CardDescription>
                Entrez les informations de base de votre entreprise
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-2">
                <Label htmlFor="organizationName">
                  Nom de l'entreprise{" "}
                  <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="organizationName"
                  name="organizationName"
                  value={formData.organizationName}
                  onChange={handleInputChange}
                  placeholder="Nom de votre entreprise"
                />
                {errors.organizationName && (
                  <p className="text-sm text-destructive flex items-center mt-1">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {errors.organizationName}
                  </p>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="organizationType">
                  Type d'entreprise <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={formData.organizationType}
                  onValueChange={(value) =>
                    handleSelectChange("organizationType", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionnez un type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Company">Entreprise</SelectItem>
                    <SelectItem value="Startup">Startup</SelectItem>
                    <SelectItem value="NGO">ONG</SelectItem>
                  </SelectContent>
                </Select>
                {errors.organizationType && (
                  <p className="text-sm text-destructive flex items-center mt-1">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {errors.organizationType}
                  </p>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="organizationDescription">
                  Description <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="organizationDescription"
                  name="organizationDescription"
                  value={formData.organizationDescription}
                  onChange={handleInputChange}
                  placeholder="Décrivez votre entreprise"
                  rows={4}
                />
                {errors.organizationDescription && (
                  <p className="text-sm text-destructive flex items-center mt-1">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {errors.organizationDescription}
                  </p>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="sectorOfActivity">
                  Secteur d'activité <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="sectorOfActivity"
                  name="sectorOfActivity"
                  value={formData.sectorOfActivity}
                  onChange={handleInputChange}
                  placeholder="Ex: Technologie, Finance, Santé"
                />
                {errors.sectorOfActivity && (
                  <p className="text-sm text-destructive flex items-center mt-1">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {errors.sectorOfActivity}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="dateOfFoundation">Date de fondation</Label>
                  <Input
                    id="dateOfFoundation"
                    name="dateOfFoundation"
                    type="date"
                    value={formData.dateOfFoundation}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="founderName">Nom du fondateur</Label>
                  <Input
                    id="founderName"
                    name="founderName"
                    value={formData.founderName}
                    onChange={handleInputChange}
                    placeholder="Nom du fondateur"
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button type="button" onClick={handleNextStep}>
                Suivant
              </Button>
            </CardFooter>
          </Card>
        )}

        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle>Coordonnées et adresse</CardTitle>
              <CardDescription>
                Entrez les coordonnées et l'adresse de votre entreprise
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-2">
                <Label htmlFor="email">
                  Email <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="contact@entreprise.com"
                />
                {errors.email && (
                  <p className="text-sm text-destructive flex items-center mt-1">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="phoneNumber">
                    Téléphone <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="phoneNumber"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    placeholder="+33 1 23 45 67 89"
                  />
                  {errors.phoneNumber && (
                    <p className="text-sm text-destructive flex items-center mt-1">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.phoneNumber}
                    </p>
                  )}
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="websiteURL">
                    Site web <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="websiteURL"
                    name="websiteURL"
                    value={formData.websiteURL}
                    onChange={handleInputChange}
                    placeholder="https://www.entreprise.com"
                  />
                  {errors.websiteURL && (
                    <p className="text-sm text-destructive flex items-center mt-1">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.websiteURL}
                    </p>
                  )}
                </div>
              </div>

              <Separator />

              <h3 className="text-lg font-medium">Adresse</h3>

              <div className="grid gap-2">
                <Label htmlFor="address.street">Rue</Label>
                <Input
                  id="address.street"
                  name="address.street"
                  value={formData.address.street}
                  onChange={handleInputChange}
                  placeholder="123 rue de l'Exemple"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="address.city">
                    Ville <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="address.city"
                    name="address.city"
                    value={formData.address.city}
                    onChange={handleInputChange}
                    placeholder="Paris"
                  />
                  {errors["address.city"] && (
                    <p className="text-sm text-destructive flex items-center mt-1">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors["address.city"]}
                    </p>
                  )}
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="address.zipCode">Code postal</Label>
                  <Input
                    id="address.zipCode"
                    name="address.zipCode"
                    value={formData.address.zipCode}
                    onChange={handleInputChange}
                    placeholder="75001"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="address.state">Région / État</Label>
                  <Input
                    id="address.state"
                    name="address.state"
                    value={formData.address.state}
                    onChange={handleInputChange}
                    placeholder="Île-de-France"
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="address.country">
                    Pays <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="address.country"
                    name="address.country"
                    value={formData.address.country}
                    onChange={handleInputChange}
                    placeholder="France"
                  />
                  {errors["address.country"] && (
                    <p className="text-sm text-destructive flex items-center mt-1">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors["address.country"]}
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button type="button" variant="outline" onClick={handlePrevStep}>
                Précédent
              </Button>
              <Button type="button" onClick={handleNextStep}>
                Suivant
              </Button>
            </CardFooter>
          </Card>
        )}

        {step === 3 && (
          <Card>
            <CardHeader>
              <CardTitle>Informations du propriétaire</CardTitle>
              <CardDescription>
                Entrez vos informations en tant que propriétaire de l'entreprise
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-2">
                <Label htmlFor="ownerAttributes.occupation">
                  Poste <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="ownerAttributes.occupation"
                  name="ownerAttributes.occupation"
                  value={formData.ownerAttributes.occupation}
                  onChange={handleInputChange}
                  placeholder="PDG, Directeur, Fondateur, etc."
                />
                {errors["ownerAttributes.occupation"] && (
                  <p className="text-sm text-destructive flex items-center mt-1">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {errors["ownerAttributes.occupation"]}
                  </p>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="ownerAttributes.linkedInProfile">
                  Profil LinkedIn
                </Label>
                <Input
                  id="ownerAttributes.linkedInProfile"
                  name="ownerAttributes.linkedInProfile"
                  value={formData.ownerAttributes.linkedInProfile}
                  onChange={handleInputChange}
                  placeholder="https://www.linkedin.com/in/votre-profil"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="ownerAttributes.userDescription">
                  Description professionnelle{" "}
                  <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="ownerAttributes.userDescription"
                  name="ownerAttributes.userDescription"
                  value={formData.ownerAttributes.userDescription}
                  onChange={handleInputChange}
                  placeholder="Décrivez votre rôle et vos responsabilités dans l'entreprise"
                  rows={4}
                />
                {errors["ownerAttributes.userDescription"] && (
                  <p className="text-sm text-destructive flex items-center mt-1">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {errors["ownerAttributes.userDescription"]}
                  </p>
                )}
              </div>

              <div className="flex items-center p-4 bg-blue-50 rounded-md">
                <Building className="h-5 w-5 text-blue-500 mr-2" />
                <p className="text-sm text-blue-700">
                  En créant cette entreprise, vous en deviendrez automatiquement
                  le propriétaire principal avec tous les droits
                  d'administration.
                </p>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button type="button" variant="outline" onClick={handlePrevStep}>
                Précédent
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Création en cours..." : "Créer l'entreprise"}
              </Button>
            </CardFooter>
          </Card>
        )}
      </form>
    </div>
  );
}
