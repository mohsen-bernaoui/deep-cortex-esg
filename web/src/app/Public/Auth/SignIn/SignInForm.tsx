import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRegister } from "@/Hooks/Service/Commen/Use-Auth";

const baseSchema = z.object({
  email: z.string().email({
    message: "Veuillez entrer une adresse email valide.",
  }),
  password: z
    .string()
    .min(8, {
      message: "Le mot de passe doit contenir au moins 8 caractères.",
    })
    .regex(/[A-Z]/, {
      message: "Le mot de passe doit contenir au moins une lettre majuscule.",
    })
    .regex(/[a-z]/, {
      message: "Le mot de passe doit contenir au moins une lettre minuscule.",
    })
    .regex(/[0-9]/, {
      message: "Le mot de passe doit contenir au moins un chiffre.",
    }),
  confirmPassword: z.string(),
  firstname: z
    .string()
    .min(2, { message: "Le prénom doit contenir au moins 2 caractères." }),
  lastname: z
    .string()
    .min(2, { message: "Le nom doit contenir au moins 2 caractères." }),
  dateofbirth: z.date({
    required_error: "Veuillez sélectionner une date de naissance.",
  }),
  gender: z.enum(["Male", "Female"], {
    required_error: "Veuillez sélectionner votre genre.",
  }),
  phoneNumber: z
    .string()
    .min(8, {
      message: "Le numéro de téléphone doit contenir au moins 8 chiffres.",
    })
    .max(9, {
      message: "Le numéro de téléphone ne peut pas dépasser 9 chiffres.",
    })
    .regex(/^\d+$/, {
      message: "Le numéro de téléphone doit contenir uniquement des chiffres.",
    }),
  country: z.string().min(2, { message: "Veuillez entrer un pays valide." }),
  state: z.string().min(2, { message: "Veuillez entrer une région valide." }),
  city: z.string().min(2, { message: "Veuillez entrer une ville valide." }),
  zipCode: z
    .string()
    .min(4, { message: "Veuillez entrer un code postal valide." }),
  street: z.string().min(3, { message: "Veuillez entrer une rue valide." }),
});

const formSchema = baseSchema.refine(
  (data) => data.password === data.confirmPassword,
  {
    message: "Les mots de passe ne correspondent pas.",
    path: ["confirmPassword"],
  },
);

const accountSchema = baseSchema.pick({
  email: true,
  password: true,
  confirmPassword: true,
});
const personalInfoSchema = baseSchema.pick({
  firstname: true,
  lastname: true,
  dateofbirth: true,
  gender: true,
  phoneNumber: true,
});

const addressSchema = baseSchema.pick({
  country: true,
  state: true,
  city: true,
  zipCode: true,
  street: true,
});
// Étapes du formulaire
const steps = [
  {
    id: "account",
    name: "Compte",
    fields: ["email", "password", "confirmPassword"],
    schema: accountSchema,
  },
  {
    id: "personal",
    name: "Informations personnelles",
    fields: ["firstname", "lastname", "dateofbirth", "gender", "phoneNumber"],
    schema: personalInfoSchema,
  },
  {
    id: "address",
    name: "Adresse",
    fields: ["country", "state", "city", "zipCode", "street"],
    schema: addressSchema,
  },
  {
    id: "review",
    name: "Vérification",
    fields: [],
  },
];

export default function SignInForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { mutate: register } = useRegister();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
      firstname: "",
      lastname: "",
      phoneNumber: "",
      country: "",
      state: "",
      city: "",
      zipCode: "",
      street: "",
    },
    mode: "onChange",
  });

  // Vérifier si l'étape actuelle est valide
  const validateCurrentStep = async () => {
    const currentStepData = steps[currentStep];

    // Si c'est l'étape de vérification, pas besoin de validation
    if (currentStepData.id === "review") return true;

    const fieldsToValidate = currentStepData.fields;
    const currentValues = form.getValues();

    // Créer un objet avec uniquement les champs de l'étape actuelle
    const stepData = fieldsToValidate.reduce(
      (acc, field) => {
        acc[field] = currentValues[field as keyof typeof currentValues];
        return acc;
      },
      {} as Record<string, any>,
    );

    try {
      // Valider avec le schéma de l'étape actuelle
      await currentStepData.schema.parseAsync(stepData);
      return true;
    } catch (error) {
      // Déclencher la validation du formulaire pour afficher les erreurs
      await form.trigger(fieldsToValidate as any[]);
      return false;
    }
  };

  // Passer à l'étape suivante
  const nextStep = async () => {
    const isValid = await validateCurrentStep();
    if (!isValid) return;

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  // Revenir à l'étape précédente
  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Soumettre le formulaire
  async function handleSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);

    try {
      const formData = {
        Email: values.email,
        Password: values.password,
        Firstname: values.firstname,
        Lastname: values.lastname,
        Dateofbirth: values.dateofbirth,
        Gender: values.gender,
        PhoneNumber: values.phoneNumber,
        Address: {
          Country: values.country,
          State: values.state,
          City: values.city,
          ZipCode: values.zipCode,
          Street: values.street,
        },
      };
      console.log("🚀 ~ handleSubmit ~ formData:", formData);

      register(formData);
    } catch (err) {
      console.error("Erreur d'inscription:", err);
      setError("Une erreur est survenue lors de l'inscription.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Indicateur d'étapes */}
      <nav aria-label="Progression d'inscription">
        <ol className="flex items-center w-full">
          {steps.map((step, index) => (
            <li
              key={step.id}
              className={cn(
                "flex items-center",
                index < steps.length - 1 ? "w-full" : "",
              )}
            >
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "flex items-center justify-center w-8 h-8 rounded-full border text-xs font-medium",
                    currentStep > index
                      ? "bg-primary text-primary-foreground border-primary"
                      : currentStep === index
                        ? "border-primary text-primary"
                        : "border-muted-foreground text-muted-foreground",
                  )}
                >
                  {currentStep > index ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    index + 1
                  )}
                </div>
                <span
                  className={cn(
                    "text-xs mt-1",
                    currentStep === index
                      ? "text-primary font-medium"
                      : "text-muted-foreground",
                  )}
                >
                  {step.name}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "w-full h-[1px] mx-2",
                    currentStep > index
                      ? "bg-primary"
                      : "bg-muted-foreground/30",
                  )}
                />
              )}
            </li>
          ))}
        </ol>
      </nav>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8">
          {error && (
            <div className="bg-destructive/15 p-3 rounded-md text-destructive">
              {error}
            </div>
          )}

          {/* Étape 1: Informations de compte */}
          {currentStep === 0 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold">
                  Informations de compte
                </h2>
                <p className="text-sm text-muted-foreground">
                  Entrez vos informations de connexion
                </p>
              </div>
              <div className="grid gap-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="exemple@email.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Mot de passe</FormLabel>
                      <FormControl>
                        <Input type="password" {...field} />
                      </FormControl>
                      <FormDescription>
                        Au moins 8 caractères avec majuscules, minuscules et
                        chiffres
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Confirmer le mot de passe</FormLabel>
                      <FormControl>
                        <Input type="password" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
          )}

          {/* Étape 2: Informations personnelles */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold">
                  Informations personnelles
                </h2>
                <p className="text-sm text-muted-foreground">
                  Entrez vos informations personnelles
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="firstname"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Prénom</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="lastname"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nom</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="dateofbirth"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Date de naissance</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "w-full pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground",
                              )}
                            >
                              {field.value ? (
                                format(field.value, "P", { locale: fr })
                              ) : (
                                <span>Sélectionner une date</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) =>
                              date > new Date() || date < new Date("1900-01-01")
                            }
                            initialFocus
                            locale={fr}
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="gender"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Genre</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionner un genre" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Male">Homme</SelectItem>
                          <SelectItem value="Female">Femme</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Numéro de téléphone</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
          )}

          {/* Étape 3: Adresse */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold">Adresse</h2>
                <p className="text-sm text-muted-foreground">
                  Entrez votre adresse complète
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="country"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Pays</FormLabel>
                      <FormControl>
                        <Input placeholder="Tunisie" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="state"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Région</FormLabel>
                      <FormControl>
                        <Input placeholder="Tunis" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="city"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ville</FormLabel>
                      <FormControl>
                        <Input placeholder="Tunis" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="zipCode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Code postal</FormLabel>
                      <FormControl>
                        <Input placeholder="1001" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="sm:col-span-2">
                  <FormField
                    control={form.control}
                    name="street"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Rue</FormLabel>
                        <FormControl>
                          <Input placeholder="Rue Habib Bourguiba" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Étape 4: Vérification */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold">
                  Vérifiez vos informations
                </h2>
                <p className="text-sm text-muted-foreground">
                  Assurez-vous que toutes les informations sont correctes avant
                  de soumettre
                </p>
              </div>

              <div className="space-y-4">
                <div className="bg-muted p-4 rounded-md">
                  <h3 className="font-medium mb-2">Informations de compte</h3>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="text-muted-foreground">Email:</div>
                    <div>{form.getValues("email")}</div>
                  </div>
                </div>

                <div className="bg-muted p-4 rounded-md">
                  <h3 className="font-medium mb-2">
                    Informations personnelles
                  </h3>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="text-muted-foreground">Prénom:</div>
                    <div>{form.getValues("firstname")}</div>

                    <div className="text-muted-foreground">Nom:</div>
                    <div>{form.getValues("lastname")}</div>

                    <div className="text-muted-foreground">
                      Date de naissance:
                    </div>
                    <div>
                      {form.getValues("dateofbirth")
                        ? format(form.getValues("dateofbirth"), "P", {
                            locale: fr,
                          })
                        : ""}
                    </div>

                    <div className="text-muted-foreground">Genre:</div>
                    <div>
                      {form.getValues("gender") === "Male" ? "Homme" : "Femme"}
                    </div>

                    <div className="text-muted-foreground">Téléphone:</div>
                    <div>{form.getValues("phoneNumber")}</div>
                  </div>
                </div>

                <div className="bg-muted p-4 rounded-md">
                  <h3 className="font-medium mb-2">Adresse</h3>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="text-muted-foreground">Pays:</div>
                    <div>{form.getValues("country")}</div>

                    <div className="text-muted-foreground">Région:</div>
                    <div>{form.getValues("state")}</div>

                    <div className="text-muted-foreground">Ville:</div>
                    <div>{form.getValues("city")}</div>

                    <div className="text-muted-foreground">Code postal:</div>
                    <div>{form.getValues("zipCode")}</div>

                    <div className="text-muted-foreground">Rue:</div>
                    <div>{form.getValues("street")}</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation entre les étapes */}
          <div className="flex justify-between pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 0}
            >
              Précédent
            </Button>

            {currentStep < steps.length - 1 ? (
              <Button type="button" onClick={nextStep}>
                Suivant
              </Button>
            ) : (
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Inscription en cours..." : "S'inscrire"}
              </Button>
            )}
          </div>
        </form>
      </Form>
    </div>
  );
}
