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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, Clock, LogOut, HelpCircle } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Card } from "@/components/ui/card";

const formSchema = z.object({
  leaveReason: z
    .string()
    .min(20, "La raison doit contenir au moins 20 caractères"),
  leaveDate: z.string().min(1, "La date de départ est requise"),
  leaveDuration: z.coerce
    .number()
    .min(1, "La durée doit être d'au moins 1 jour"),
  leaveType: z.enum(["temporary", "permanent", "other"]),
});

interface LeaveRequestFormProps {
  onSubmit: (data: any) => void;
  isSubmitting: boolean;
}

export default function LeaveRequestForm({
  onSubmit,
  isSubmitting,
}: LeaveRequestFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      leaveReason: "",
      leaveDate: "",
      leaveDuration: 1,
      leaveType: "temporary",
    },
  });

  const handleSubmit = (values: z.infer<typeof formSchema>) => {
    onSubmit({
      LeaveReason: values.leaveReason,
      LeaveDate: new Date(values.leaveDate),
      LeaveDuration: values.leaveDuration,
      LeaveType: values.leaveType,
    });
  };

  const leaveType = form.watch("leaveType");

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <Card className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-900/30 p-4">
          <div className="flex items-start gap-3">
            <HelpCircle className="h-5 w-5 text-amber-500 mt-0.5" />
            <div>
              <p className="font-medium">Information importante</p>
              <p className="text-sm text-muted-foreground mt-1">
                {leaveType === "permanent"
                  ? "Une demande de départ permanent (démission) nécessite généralement un préavis selon votre contrat de travail."
                  : "Les demandes de congé doivent être soumises au moins 2 semaines à l'avance pour être traitées correctement."}
              </p>
            </div>
          </div>
        </Card>

        <FormField
          control={form.control}
          name="leaveType"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-2">
                <LogOut className="h-4 w-4" />
                Type de départ
              </FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un type de départ" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="temporary">Temporaire (congé)</SelectItem>
                  <SelectItem value="permanent">
                    Permanent (démission)
                  </SelectItem>
                  <SelectItem value="other">Autre</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="leaveDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Date de départ
                </FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="leaveDuration"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-center justify-between">
                  <FormLabel className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Durée (jours)
                  </FormLabel>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <HelpCircle className="h-4 w-4 text-muted-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>
                          Pour un départ permanent, indiquez votre période de
                          préavis en jours.
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <FormControl>
                  <Input type="number" min="1" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="leaveReason"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Raison du départ</FormLabel>
              <FormControl>
                <Textarea
                  placeholder={
                    leaveType === "permanent"
                      ? "Veuillez expliquer les raisons de votre démission..."
                      : "Veuillez expliquer les raisons de votre demande de congé..."
                  }
                  className="min-h-32 resize-y"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end">
          <Button type="submit" disabled={isSubmitting} className="gap-2">
            {leaveType === "permanent" ? (
              <LogOut className="h-4 w-4" />
            ) : (
              <Calendar className="h-4 w-4" />
            )}
            {isSubmitting ? "Soumission en cours..." : "Soumettre la demande"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
