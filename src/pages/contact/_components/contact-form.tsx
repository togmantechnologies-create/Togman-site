import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "convex/react";
import { ConvexError } from "convex/values";
import { CheckCircle2, RotateCcw } from "lucide-react";
import { api } from "@/convex/_generated/api.js";
import { BUDGET_OPTIONS, SERVICE_OPTIONS } from "@/convex/schema/enquiries.ts";
import { Button } from "@/components/ui/button.tsx";
import { Checkbox } from "@/components/ui/checkbox.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Textarea } from "@/components/ui/textarea.tsx";
import { Spinner } from "@/components/ui/spinner.tsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.tsx";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form.tsx";
import { CONTACT } from "@/lib/site.ts";

const schema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  workEmail: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().max(40).optional(),
  organization: z.string().trim().max(160).optional(),
  service: z.enum(SERVICE_OPTIONS, { message: "Please choose a service." }),
  budget: z.enum(BUDGET_OPTIONS).optional(),
  message: z.string().trim().min(10, "Please tell us a little more (at least 10 characters).").max(5000),
  consent: z.literal(true, { message: "Please confirm your consent to continue." }),
  website: z.string().optional(),
});
type FormValues = z.infer<typeof schema>;

function isService(v: string | null): v is (typeof SERVICE_OPTIONS)[number] {
  return SERVICE_OPTIONS.some((s) => s === v);
}

// Time spent on the form, used server-side to reject instant bot submissions.
function elapsedSince(start: number): number {
  return performance.now() - start;
}

export default function ContactForm() {
  const [params] = useSearchParams();
  const submit = useMutation(api.enquiries.submit);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorDetail, setErrorDetail] = useState<string>();
  const [startedAt, setStartedAt] = useState(() => performance.now());

  const presetService = params.get("service");
  const presetProduct = params.get("product");

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      workEmail: "",
      phone: "",
      organization: "",
      service: isService(presetService) ? presetService : undefined,
      budget: undefined,
      message: presetProduct ? `I would like to learn more about ${presetProduct}.` : "",
      website: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setStatus("idle");
    try {
      await submit({
        ...values,
        consent: true,
        elapsedMs: elapsedSince(startedAt),
      });
      setStatus("success");
      form.reset();
    } catch (error) {
      setErrorDetail(
        error instanceof ConvexError
          ? (error.data as { message: string }).message
          : undefined,
      );
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-5 rounded-xl border bg-card p-8 md:p-10">
        <CheckCircle2 className="size-12 text-primary" aria-hidden />
        <h2 className="text-2xl font-extrabold">Enquiry received</h2>
        <p className="leading-relaxed text-muted-foreground">
          Thank you for contacting Togman Technologies. Your enquiry has been received. Our team
          will review your message and get back to you.
        </p>
        <Button
          variant="secondary"
          onClick={() => {
            setStartedAt(performance.now());
            setStatus("idle");
          }}
        >
          <RotateCcw /> Send another enquiry
        </Button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        noValidate
        className="space-y-5 rounded-xl border bg-card p-6 md:p-8"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name *</FormLabel>
                <FormControl>
                  <Input placeholder="Adaeze Okafor" autoComplete="name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="workEmail"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Work Email *</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="adaeze@company.com" autoComplete="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone Number</FormLabel>
                <FormControl>
                  <Input type="tel" placeholder="+234 800 000 0000" autoComplete="tel" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="organization"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Organization</FormLabel>
                <FormControl>
                  <Input placeholder="Company or institution" autoComplete="organization" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="service"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Service of Interest *</FormLabel>
                <Select onValueChange={field.onChange} value={field.value ?? ""}>
                  <FormControl>
                    <SelectTrigger className="w-full cursor-pointer">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {SERVICE_OPTIONS.map((s) => (
                      <SelectItem key={s} value={s} className="cursor-pointer">
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="budget"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Estimated Budget</FormLabel>
                <Select onValueChange={field.onChange} value={field.value ?? ""}>
                  <FormControl>
                    <SelectTrigger className="w-full cursor-pointer">
                      <SelectValue placeholder="Optional" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {BUDGET_OPTIONS.map((b) => (
                      <SelectItem key={b} value={b} className="cursor-pointer">
                        {b}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tell us about your needs *</FormLabel>
              <FormControl>
                <Textarea
                  rows={6}
                  placeholder="What are you trying to improve? Share your goals, timelines and any context that helps."
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Honeypot: hidden from people and assistive tech, bots tend to fill it */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Website
            <input tabIndex={-1} autoComplete="off" {...form.register("website")} />
          </label>
        </div>

        <FormField
          control={form.control}
          name="consent"
          render={({ field }) => (
            <FormItem>
              <div className="flex items-start gap-3">
                <FormControl>
                  <Checkbox
                    checked={field.value === true}
                    onCheckedChange={(c) => field.onChange(c === true ? true : undefined)}
                    className="mt-0.5 cursor-pointer"
                  />
                </FormControl>
                <FormLabel className="cursor-pointer text-sm leading-relaxed font-normal">
                  I agree that Togman Technologies may use the information I provide to respond to
                  this enquiry. *
                </FormLabel>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        {status === "error" && (
          <div role="alert" className="rounded-lg border border-destructive/40 bg-destructive/5 p-4 text-sm">
            <p>
              We could not submit your enquiry at this time. Please try again or contact us
              directly at{" "}
              <a href={`mailto:${CONTACT.email}`} className="font-semibold underline">
                {CONTACT.email}
              </a>
              .
            </p>
            {errorDetail && (
              <details className="pt-2 text-muted-foreground">
                <summary className="cursor-pointer">Details</summary>
                {errorDetail}
              </details>
            )}
          </div>
        )}

        <Button type="submit" size="xl" disabled={form.formState.isSubmitting} className="w-full sm:w-auto">
          {form.formState.isSubmitting && <Spinner />}
          Send Enquiry
        </Button>

        <p className="text-xs leading-relaxed text-muted-foreground">
          We use the information you submit to respond to your enquiry and manage relevant business
          communication. Please do not submit confidential or sensitive information through this
          form.
        </p>
      </form>
    </Form>
  );
}
