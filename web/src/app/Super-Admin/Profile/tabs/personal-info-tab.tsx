"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useUpdateProfile } from "@/Hooks/Service/Super Admin/Use-Profile"
import { Pencil, Save, X } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

interface PersonalInfoTabProps {
  profileData: any
  userId: string
}

export function PersonalInfoTab({ profileData, userId }: PersonalInfoTabProps) {
  const [isEditing, setIsEditing] = useState(false)
  const updateProfile = useUpdateProfile(userId)

  const [formData, setFormData] = useState({
    Firstname: profileData?.UserInformation?.Firstname || "",
    Lastname: profileData?.UserInformation?.Lastname || "",
    PhoneNumber: profileData?.UserInformation?.PhoneNumber || "",
    Gender: profileData?.UserInformation?.Gender || "",
    Address: {
      Country: profileData?.UserInformation?.Address?.Country || "",
      State: profileData?.UserInformation?.Address?.State || "",
      City: profileData?.UserInformation?.Address?.City || "",
      ZipCode: profileData?.UserInformation?.Address?.ZipCode || "",
      Street: profileData?.UserInformation?.Address?.Street || "",
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    updateProfile.mutate(formData, {
      onSuccess: () => {
        setIsEditing(false)
      },
    })
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleAddressChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      Address: { ...prev.Address, [field]: value },
    }))
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <Card className="shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-6">
          <h2 className="text-2xl font-light">Informations Personnelles</h2>
          {!isEditing ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 font-medium h-10 px-4"
            >
              <Pencil className="h-4 w-4" />
              Modifier
            </Button>
          ) : (
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsEditing(false)}
                className="flex items-center gap-2 font-medium h-10 px-4"
              >
                <X className="h-4 w-4" />
                Annuler
              </Button>
              <Button
                size="sm"
                onClick={handleSubmit}
                disabled={updateProfile.isLoading}
                className="flex items-center gap-2 font-medium h-10 px-4"
              >
                <Save className="h-4 w-4" />
                {updateProfile.isLoading ? "Sauvegarde..." : "Sauvegarder"}
              </Button>
            </div>
          )}
        </CardHeader>

        <CardContent className="space-y-10">
          {isEditing ? (
            <form className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label htmlFor="firstname" className="text-sm font-medium">
                    Prénom
                  </Label>
                  <Input
                    id="firstname"
                    value={formData.Firstname}
                    onChange={(e) => handleInputChange("Firstname", e.target.value)}
                    className="h-12"
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="lastname" className="text-sm font-medium">
                    Nom
                  </Label>
                  <Input
                    id="lastname"
                    value={formData.Lastname}
                    onChange={(e) => handleInputChange("Lastname", e.target.value)}
                    className="h-12"
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="phone" className="text-sm font-medium">
                    Téléphone
                  </Label>
                  <Input
                    id="phone"
                    value={formData.PhoneNumber}
                    onChange={(e) => handleInputChange("PhoneNumber", e.target.value)}
                    className="h-12"
                  />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="gender" className="text-sm font-medium">
                    Genre
                  </Label>
                  <Select value={formData.Gender} onValueChange={(value) => handleInputChange("Gender", value)}>
                    <SelectTrigger id="gender" className="h-12">
                      <SelectValue placeholder="Sélectionner le genre" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Homme</SelectItem>
                      <SelectItem value="Female">Femme</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              <div className="space-y-8">
                <h3 className="text-xl font-light">Adresse</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label htmlFor="country" className="text-sm font-medium">
                      Pays
                    </Label>
                    <Input
                      id="country"
                      value={formData.Address.Country}
                      onChange={(e) => handleAddressChange("Country", e.target.value)}
                      className="h-12"
                    />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="state" className="text-sm font-medium">
                      État/Région
                    </Label>
                    <Input
                      id="state"
                      value={formData.Address.State}
                      onChange={(e) => handleAddressChange("State", e.target.value)}
                      className="h-12"
                    />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="city" className="text-sm font-medium">
                      Ville
                    </Label>
                    <Input
                      id="city"
                      value={formData.Address.City}
                      onChange={(e) => handleAddressChange("City", e.target.value)}
                      className="h-12"
                    />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="zipcode" className="text-sm font-medium">
                      Code Postal
                    </Label>
                    <Input
                      id="zipcode"
                      value={formData.Address.ZipCode}
                      onChange={(e) => handleAddressChange("ZipCode", e.target.value)}
                      className="h-12"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <Label htmlFor="street" className="text-sm font-medium">
                    Rue
                  </Label>
                  <Input
                    id="street"
                    value={formData.Address.Street}
                    onChange={(e) => handleAddressChange("Street", e.target.value)}
                    className="h-12"
                  />
                </div>
              </div>
            </form>
          ) : (
            <div className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-muted-foreground">Prénom</Label>
                  <p className="text-lg font-normal">{profileData?.UserInformation?.Firstname || "Non renseigné"}</p>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-muted-foreground">Nom</Label>
                  <p className="text-lg font-normal">{profileData?.UserInformation?.Lastname || "Non renseigné"}</p>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-muted-foreground">Téléphone</Label>
                  <p className="text-lg font-normal">{profileData?.UserInformation?.PhoneNumber || "Non renseigné"}</p>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-muted-foreground">Genre</Label>
                  <p className="text-lg font-normal">
                    {profileData?.UserInformation?.Gender === "Male"
                      ? "Homme"
                      : profileData?.UserInformation?.Gender === "Female"
                        ? "Femme"
                        : "Non renseigné"}
                  </p>
                </div>
              </div>

              <Separator />

              <div className="space-y-8">
                <h3 className="text-xl font-light">Adresse</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-muted-foreground">Pays</Label>
                    <p className="text-lg font-normal">
                      {profileData?.UserInformation?.Address?.Country || "Non renseigné"}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-muted-foreground">État/Région</Label>
                    <p className="text-lg font-normal">
                      {profileData?.UserInformation?.Address?.State || "Non renseigné"}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-muted-foreground">Ville</Label>
                    <p className="text-lg font-normal">
                      {profileData?.UserInformation?.Address?.City || "Non renseigné"}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-muted-foreground">Code Postal</Label>
                    <p className="text-lg font-normal">
                      {profileData?.UserInformation?.Address?.ZipCode || "Non renseigné"}
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-muted-foreground">Rue</Label>
                  <p className="text-lg font-normal">
                    {profileData?.UserInformation?.Address?.Street || "Non renseigné"}
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
