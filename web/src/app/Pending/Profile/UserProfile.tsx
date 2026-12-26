import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { UserIcon, Mail, Phone, MapPin, Calendar } from "lucide-react";
import { User } from "@/Types/User/User";
import { UserInformation } from "@/Types/User/UserInformation";

interface UserProfileProps {
  readonly user: User;
  readonly userInfo: UserInformation;
  readonly onUpdateUserInfo: (data: Partial<UserInformation>) => Promise<void>;
}

export default function UserProfile({
  user,
  userInfo,
  onUpdateUserInfo,
}: UserProfileProps) {
  const [activeTab, setActiveTab] = useState("profile");

  // User Information Form State
  const [firstname, setFirstname] = useState(userInfo.Firstname);
  const [lastname, setLastname] = useState(userInfo.Lastname);
  const [dateOfBirth, setDateOfBirth] = useState(
    userInfo.Dateofbirth
      ? new Date(userInfo.Dateofbirth).toISOString().split("T")[0]
      : ""
  );
  const [phoneNumber, setPhoneNumber] = useState(userInfo.PhoneNumber);
  const [gender, setGender] = useState<"Male" | "Female">(userInfo.Gender);

  // Address Form State
  const [country, setCountry] = useState(userInfo.Address.Country);
  const [state, setState] = useState(userInfo.Address.State);
  const [city, setCity] = useState(userInfo.Address.City);
  const [zipCode, setZipCode] = useState(userInfo.Address.ZipCode);
  const [street, setStreet] = useState(userInfo.Address.Street);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const updatedUserInfo: Partial<UserInformation> = {
      Firstname: firstname,
      Lastname: lastname,
      Dateofbirth: new Date(dateOfBirth),
      PhoneNumber: phoneNumber,
      Gender: gender,
      Address: {
        Country: country,
        State: state,
        City: city,
        ZipCode: zipCode,
        Street: street,
      },
    };

    await onUpdateUserInfo(updatedUserInfo);
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="container mx-auto py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Profil Utilisateur</h1>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="profile">Aperçu du profil</TabsTrigger>
            <TabsTrigger value="edit">Modifier le profil</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="md:col-span-1">
                <CardHeader className="text-center">
                  <div className="mx-auto bg-primary/10 w-24 h-24 rounded-full flex items-center justify-center mb-2">
                    <UserIcon className="h-12 w-12 text-primary" />
                  </div>
                  <CardTitle>
                    {userInfo.Firstname} {userInfo.Lastname}
                  </CardTitle>
                  <CardDescription>
                    {user.Role === "pending"
                      ? "Utilisateur en attente"
                      : user.Role === "employee"
                      ? "Employé"
                      : user.Role === "owner"
                      ? "Propriétaire"
                      : "Administrateur"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{user.Email}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{userInfo.PhoneNumber}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">
                        {formatDate(userInfo.Dateofbirth)}
                      </span>
                    </div>

                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div className="text-sm">
                        <p>{userInfo.Address.Street}</p>
                        <p>
                          {userInfo.Address.ZipCode} {userInfo.Address.City}
                        </p>
                        <p>
                          {userInfo.Address.State}, {userInfo.Address.Country}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle>Informations du compte</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-medium mb-1">Email</h3>
                    <p>{user.Email}</p>
                  </div>

                  <div>
                    <h3 className="font-medium mb-1">Rôle</h3>
                    <p>
                      {user.Role === "pending"
                        ? "En attente"
                        : user.Role === "employee"
                        ? "Employé"
                        : user.Role === "owner"
                        ? "Propriétaire"
                        : "Administrateur"}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-medium mb-1">Statut</h3>
                    <p>{user.Active ? "Actif" : "Inactif"}</p>
                  </div>

                  <div>
                    <h3 className="font-medium mb-1">Dernière connexion</h3>
                    <p>
                      {user.LastLogin ? formatDate(user.LastLogin) : "Jamais"}
                    </p>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="font-medium mb-1">Membre depuis</h3>
                    <p>{formatDate(user.createdAt)}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="edit" className="mt-6">
            <form onSubmit={handleSubmit}>
              <Card>
                <CardHeader>
                  <CardTitle>Informations personnelles</CardTitle>
                  <CardDescription>
                    Mettez à jour vos informations personnelles
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstname">Prénom</Label>
                      <Input
                        id="firstname"
                        value={firstname}
                        onChange={(e) => setFirstname(e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="lastname">Nom</Label>
                      <Input
                        id="lastname"
                        value={lastname}
                        onChange={(e) => setLastname(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="dateOfBirth">Date de naissance</Label>
                      <Input
                        id="dateOfBirth"
                        type="date"
                        value={dateOfBirth}
                        onChange={(e) => setDateOfBirth(e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="gender">Genre</Label>
                      <Select
                        value={gender}
                        onValueChange={(value: "Male" | "Female") =>
                          setGender(value)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner un genre" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Male">Homme</SelectItem>
                          <SelectItem value="Female">Femme</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phoneNumber">Numéro de téléphone</Label>
                    <Input
                      id="phoneNumber"
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      required
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Adresse</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="country">Pays</Label>
                      <Input
                        id="country"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="state">Région/État</Label>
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
                      <Label htmlFor="city">Ville</Label>
                      <Input
                        id="city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="zipCode">Code postal</Label>
                      <Input
                        id="zipCode"
                        value={zipCode}
                        onChange={(e) => setZipCode(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="street">Adresse</Label>
                    <Input
                      id="street"
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      required
                    />
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end">
                  <Button type="submit">Enregistrer les modifications</Button>
                </CardFooter>
              </Card>
            </form>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
