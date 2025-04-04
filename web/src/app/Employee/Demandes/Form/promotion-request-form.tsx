import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Award, HelpCircle } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const formSchema = z.object({
  motivation: z
    .string()
    .min(20, "La motivation doit contenir au moins 20 caractères"),
});

interface PromotionRequestFormProps {
  onSubmit: (motivation: string) => void;
  isSubmitting: boolean;
}

export default function PromotionRequestForm({
  onSubmit,
  isSubmitting,
}: PromotionRequestFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      motivation: "",
    },
  });

  const handleSubmit = (values: z.infer<typeof formSchema>) => {
    onSubmit(values.motivation);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-900/30 flex items-start gap-3">
          <HelpCircle className="h-5 w-5 text-blue-500 mt-0.5" />
          <div>
            <p className="font-medium">
              Conseils pour votre demande de promotion
            </p>
            <ul className="text-sm text-muted-foreground mt-2 list-disc list-inside space-y-1">
              <li>Soyez précis sur vos réalisations récentes</li>
              <li>Mettez en avant les compétences que vous avez développées</li>
              <li>Expliquez comment vous contribuez à l'entreprise</li>
              <li>Soyez professionnel et concis</li>
            </ul>
          </div>
        </div>

        <FormField
          control={form.control}
          name="motivation"
          render={({ field }) => (
            <FormItem>
              <div className="flex items-center justify-between">
                <FormLabel className="flex items-center gap-2">
                  <Award className="h-4 w-4" />
                  Motivation
                </FormLabel>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <HelpCircle className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="max-w-xs">
                        Expliquez pourquoi vous méritez une promotion et comment
                        vous avez contribué à l'entreprise.
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
              <FormControl>
                <Textarea
                  placeholder="Expliquez pourquoi vous méritez une promotion..."
                  className="min-h-40 resize-y"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end">
          <Button type="submit" disabled={isSubmitting} className="gap-2">
            <Award className="h-4 w-4" />
            {isSubmitting ? "Soumission en cours..." : "Soumettre la demande"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
