import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Info, Mail, MapPin, Send } from "lucide-react";
import { contactCategories, contactMessageSchema, type ContactMessageInput } from "@/lib/validation";
import { PageHeader } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label, Select, Textarea } from "@/components/ui/form-controls";
import { useFacultyExecutives } from "@/hooks/useFacultyData";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { site } from "@/lib/site";

const contactRoles = ["General Secretary", "Public Relations Officer", "Welfare Director", "Director of Academics"];

type FormState = ContactMessageInput & { matric_number: string };

type Errors = Partial<Record<keyof FormState, string>>;

function validate(f: FormState): Errors {
  const e: Errors = {};
  const result = contactMessageSchema.safeParse(f);
  if (result.success) return e;

  for (const issue of result.error.issues) {
    switch (issue.path[0]) {
      case "name":
        e.name ??= "Please enter your name.";
        break;
      case "email":
        e.email ??= "Please enter a valid email address.";
        break;
      case "matric_number":
        e.matric_number ??= "Please keep the matric number within 32 characters.";
        break;
      case "subject":
        e.subject ??= "Please add a subject.";
        break;
      case "message":
        e.message ??= "Your message should be at least 10 characters.";
        break;
    }
  }
  return e;
}

export default function Contact() {
  useDocumentTitle("Contact");
  const { data: execs } = useFacultyExecutives();
  const officers = (execs ?? []).filter((e) => contactRoles.includes(e.position));

  const empty: FormState = {
    name: "",
    email: "",
    matric_number: "",
    category: contactCategories[0],
    subject: "",
    message: "",
  };
  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [previewed, setPreviewed] = useState(false);

  const update = (key: keyof FormState) => (value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    setPreviewed(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk to FASSA"
        description="Questions, feedback or suggestions? Preview a message for the secretariat, or contact an officer directly."
      />

      <section className="container grid gap-10 py-12 md:py-16 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-6">
          <div className="space-y-4 rounded-lg bg-primary p-6 text-white shadow-brand">
            <h2 className="text-xl font-extrabold">Official contact</h2>
            <p className="flex gap-3 text-sm text-white/85">
              <MapPin className="h-5 w-5 shrink-0 text-secondary" />
              <span className="min-w-0 break-words">{site.contact.office}</span>
            </p>
            <a href={`mailto:${site.contact.email}`} className="flex gap-3 text-sm text-white/85 hover:text-secondary">
              <Mail className="h-5 w-5 shrink-0 text-secondary" />
              <span className="min-w-0 break-all">{site.contact.email}</span>
            </a>
          </div>

          {officers.length > 0 && (
            <div className="rounded-lg border bg-card p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-extrabold text-primary-dark">Faculty officers</h2>
              <ul className="divide-y">
                {officers.map((o) => (
                  <li key={o.id} className="flex items-center justify-between gap-3 py-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-accent">{o.position}</p>
                      <p className="font-semibold text-primary-dark">{o.name}</p>
                    </div>
                    {o.email && (
                      <a
                        href={`mailto:${o.email}`}
                        aria-label={`Email ${o.position}`}
                        className="rounded-full bg-muted p-2 text-primary hover:bg-primary hover:text-white"
                      >
                        <Mail className="h-4 w-4" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="rounded-xl border bg-card p-6 shadow-sm md:p-8">
          <AnimatePresence mode="wait">
            {previewed ? (
              <motion.div
                key="preview"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center py-12 text-center"
              >
                <Info className="h-16 w-16 text-primary" />
                <h2 className="mt-4 text-2xl font-extrabold text-primary-dark">Preview only</h2>
                <p className="mt-2 max-w-sm text-muted-foreground">
                  Your message has not been sent or saved. Contact the secretariat directly at{" "}
                  <a className="font-semibold underline" href={`mailto:${site.contact.email}`}>
                    {site.contact.email}
                  </a>
                  .
                </p>
                <div className="mt-6 w-full max-w-lg rounded-lg border bg-muted p-5 text-left">
                  <p className="font-semibold text-primary-dark">{form.subject}</p>
                  <p className="mt-2 whitespace-pre-wrap text-sm">{form.message}</p>
                  <p className="mt-4 text-xs text-muted-foreground">
                    From {form.name} ({form.email}) · {form.category}
                  </p>
                </div>
                <Button
                  className="mt-6"
                  variant="outline"
                  onClick={() => {
                    setPreviewed(false);
                  }}
                >
                  Edit message
                </Button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={onSubmit}
                noValidate
                className="grid gap-5"
                aria-label="Contact form"
              >
                <h2 className="text-2xl font-extrabold text-primary-dark">Send a message</h2>
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="grid gap-1.5">
                    <Label htmlFor="c-name">Full name</Label>
                    <Input
                      id="c-name"
                      value={form.name}
                      onChange={(e) => update("name")(e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                    />
                    <FieldError message={errors.name} />
                  </div>
                  <div className="grid gap-1.5">
                    <Label htmlFor="c-email">Email</Label>
                    <Input
                      id="c-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => update("email")(e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                    />
                    <FieldError message={errors.email} />
                  </div>
                  <div className="grid gap-1.5">
                    <Label htmlFor="c-matric">
                      Matric number <span className="font-normal text-muted-foreground">(optional)</span>
                    </Label>
                    <Input
                      id="c-matric"
                      value={form.matric_number}
                      onChange={(e) => update("matric_number")(e.target.value)}
                    />
                  </div>
                  <div className="grid gap-1.5">
                    <Label htmlFor="c-category">Category</Label>
                    <Select id="c-category" value={form.category} onChange={(e) => update("category")(e.target.value)}>
                      {contactCategories.map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </Select>
                  </div>
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor="c-subject">Subject</Label>
                  <Input
                    id="c-subject"
                    value={form.subject}
                    onChange={(e) => update("subject")(e.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                  />
                  <FieldError message={errors.subject} />
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor="c-message">Message</Label>
                  <Textarea
                    id="c-message"
                    value={form.message}
                    onChange={(e) => update("message")(e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                  />
                  <FieldError message={errors.message} />
                </div>
                <Button type="submit" size="lg" className="justify-self-start">
                  <Send />
                  Preview message
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
