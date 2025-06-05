

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useUpdateProfile } from "@/Hooks/Service/Super Admin/Use-Profile";

interface ProfileFormProps {
  readonly data: any;
  readonly userId: string;
}

export function ProfileForm({ data, userId }: ProfileFormProps) {
  const updateProfile = useUpdateProfile(userId);
  const [formData, setFormData] = useState({
    Firstname: data?.UserInformation?.Firstname ?? "",
    Lastname: data?.UserInformation?.Lastname ?? "",
    PhoneNumber: data?.UserInformation?.PhoneNumber ?? "",
    Gender: data?.UserInformation?.Gender ?? "",
    Address: {
      Country: data?.UserInformation?.Address?.Country ?? "",
      State: data?.UserInformation?.Address?.State ?? "",
      City: data?.UserInformation?.Address?.City ?? "",
      ZipCode: data?.UserInformation?.Address?.ZipCode ?? "",
      Street: data?.UserInformation?.Address?.Street ?? "",
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile.mutate(formData);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddressChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      Address: { ...prev.Address, [field]: value },
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="firstname">Prénom</Label>
          <Input
            id="firstname"
            value={formData.Firstname}
            onChange={(e) => handleInputChange("Firstname", e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="lastname">Nom</Label>
          <Input
            id="lastname"
            value={formData.Lastname}
            onChange={(e) => handleInputChange("Lastname", e.target.value)}
          />
        </div>
      </div>

      <div>
        <Label htmlFor="phone">Téléphone</Label>
        <Input
          id="phone"
          value={formData.PhoneNumber}
          onChange={(e) => handleInputChange("PhoneNumber", e.target.value)}
        />
      </div>

      <div>
        <Label htmlFor="gender">Genre</Label>
        <Select
          value={formData.Gender}
          onValueChange={(value) => handleInputChange("Gender", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Sélectionner le genre" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Male">Homme</SelectItem>
            <SelectItem value="Female">Femme</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-4">
        <Label>Adresse</Label>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="country">Pays</Label>
            <Input
              id="country"
              value={formData.Address.Country}
              onChange={(e) => handleAddressChange("Country", e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="state">État/Région</Label>
            <Input
              id="state"
              value={formData.Address.State}
              onChange={(e) => handleAddressChange("State", e.target.value)}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="city">Ville</Label>
            <Input
              id="city"
              value={formData.Address.City}
              onChange={(e) => handleAddressChange("City", e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="zipcode">Code Postal</Label>
            <Input
              id="zipcode"
              value={formData.Address.ZipCode}
              onChange={(e) => handleAddressChange("ZipCode", e.target.value)}
            />
          </div>
        </div>
        <div>
          <Label htmlFor="street">Rue</Label>
          <Input
            id="street"
            value={formData.Address.Street}
            onChange={(e) => handleAddressChange("Street", e.target.value)}
          />
        </div>
      </div>

      <Button type="submit" disabled={updateProfile.isLoading}>
        {updateProfile.isLoading ? "Mise à jour..." : "Mettre à jour le profil"}
      </Button>
    </form>
  );
}
