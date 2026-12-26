import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { useEffect } from "react";
import { Employee } from "@/Types/Company/Roles/Employee";
import { EmployeeProfileUpdateData } from "@/Hooks/Service/Employee/Use-Employee";

const formSchema = z.object({
  occupation: z.string().min(2, "Le poste doit contenir au moins 2 caractères"),
  companyEmail: z.string().email("Email invalide").optional().or(z.literal("")),
  linkedInProfile: z
    .string()
    .url("URL LinkedIn invalide")
    .optional()
    .or(z.literal("")),
  userDescription: z
    .string()
    .min(10, "La description doit contenir au moins 10 caractères"),
});

interface ProfessionalInfoFormProps {
  employee: Employee | null;
  onSubmit: (data: EmployeeProfileUpdateData) => void;
  isSubmitting: boolean;
  onCancel: () => void;
}

export default function ProfessionalInfoForm({
  employee,
  onSubmit,
  isSubmitting,
  onCancel,
}: ProfessionalInfoFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      occupation: employee?.Occupation ?? "",
      companyEmail: employee?.CompanyEmail ?? "",
      linkedInProfile: employee?.LinkedInProfile ?? "",
      userDescription: employee?.UserDescription ?? "",
    },
  });

  useEffect(() => {
    if (employee) {
      form.reset({
        occupation: employee.Occupation ?? "",
        companyEmail: employee.CompanyEmail ?? "",
        linkedInProfile: employee.LinkedInProfile ?? "",
        userDescription: employee.UserDescription ?? "",
      });
    }
  }, [employee, form.reset]);

  const handleSubmit = (values: z.infer<typeof formSchema>) => {
    onSubmit({
      occupation: values.occupation,
      companyEmail: values.companyEmail,
      linkedInProfile: values.linkedInProfile,
      userDescription: values.userDescription,
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="occupation"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Poste</FormLabel>
              <FormControl>
                <Input placeholder="Poste actuel" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="companyEmail"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email professionnel</FormLabel>
              <FormControl>
                <Input placeholder="Email professionnel" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="linkedInProfile"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Profil LinkedIn</FormLabel>
              <FormControl>
                <Input
                  placeholder="https://linkedin.com/in/votre-profil"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="userDescription"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description professionnelle</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Décrivez votre expérience et vos compétences..."
                  className="min-h-32"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={onCancel}>
            Annuler
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting
              ? "Enregistrement..."
              : "Enregistrer les modifications"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
