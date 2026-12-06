import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Loader2, MailCheck, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { signUpSchema, type SignUpInput } from "@/lib/validation";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label, Select } from "@/components/ui/form-controls";
import { departments, levels } from "@/data/departments";
import { useAuth } from "@/hooks/useAuth";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { AuthShell } from "./AuthShell";

type Errors = Partial<Record<keyof SignUpInput | "confirm", string>>;
type SignUpForm = Omit<SignUpInput, "level" | "department_slug"> & {
  level: "" | SignUpInput["level"];
  department_slug: "" | SignUpInput["department_slug"];
};

export default function SignUp() {
  useDocumentTitle("Create account");
  const { signUp, user, accountsAvailable } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState<SignUpForm>({
    full_name: "",
    department_slug: "",
    level: "",
    email: "",
    password: "",
  });
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string>();
  const [busy, setBusy] = useState(false);
  const [checkEmail, setCheckEmail] = useState(false);

  if (user) return <Navigate to="/account" replace />;

  const set = (key: keyof SignUpForm) => (value: string) => setForm((f) => ({ ...f, [key]: value }));

  const validate = (): Errors => {
    const e: Errors = {};
    const result = signUpSchema.safeParse(form);
    if (!result.success) {
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (field === "full_name" && !e.full_name) e.full_name = "Enter your first and last name.";
        if (field === "department_slug" && !e.department_slug) e.department_slug = "Choose your department.";
        if (field === "level" && !e.level) e.level = "Choose your level.";
        if (field === "email" && !e.email) e.email = "Enter a valid email address.";
        if (field === "password" && !e.password) e.password = "Use at least 8 characters.";
      }
    }
    if (confirm !== form.password) e.confirm = "Passwords don't match.";
    return e;
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    setFormError(undefined);
    try {
      const { needsConfirmation } = await signUp(signUpSchema.parse(form));
      if (needsConfirmation) {
        setCheckEmail(true);
      } else {
        toast.success("Account created. Welcome to FASSA Space!");
        navigate("/account", { replace: true });
      }
    } catch (err) {
      setFormError((err as Error).message || "Sign up failed.");
    } finally {
      setBusy(false);
    }
  };

  if (checkEmail) {
    return (
      <AuthShell title="Check your email" subtitle="One more step to activate your account.">
        <div className="flex flex-col items-center rounded-lg bg-muted p-8 text-center">
          <MailCheck className="h-14 w-14 text-primary" />
          <p className="mt-4 text-muted-foreground">
            We've sent a confirmation link to <strong className="text-foreground">{form.email}</strong>. Open it to
            activate your account, then sign in.
          </p>
          <Button asChild className="mt-6">
            <Link to="/sign-in">Go to sign in</Link>
          </Button>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell title="Create your account" subtitle="For students of the Faculty of Science, University of Ibadan.">
      <form onSubmit={onSubmit} noValidate className="grid gap-4" aria-label="Sign up form">
        <div className="grid gap-1.5">
          <Label htmlFor="su-name">Full name</Label>
          <Input
            id="su-name"
            autoComplete="name"
            value={form.full_name}
            onChange={(e) => set("full_name")(e.target.value)}
            aria-invalid={Boolean(errors.full_name)}
          />
          <FieldError message={errors.full_name} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <Label htmlFor="su-level">Level</Label>
            <Select
              id="su-level"
              value={form.level}
              onChange={(e) => set("level")(e.target.value)}
              aria-invalid={Boolean(errors.level)}
            >
              <option value="">Select level</option>
              {levels.map((l) => (
                <option key={l} value={l}>
                  {l} Level
                </option>
              ))}
            </Select>
            <FieldError message={errors.level} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="su-dept">Department</Label>
            <Select
              id="su-dept"
              value={form.department_slug}
              onChange={(e) => set("department_slug")(e.target.value)}
              aria-invalid={Boolean(errors.department_slug)}
            >
              <option value="">Select department</option>
              {departments.map((d) => (
                <option key={d.slug} value={d.slug}>
                  {d.name}
                </option>
              ))}
            </Select>
            <FieldError message={errors.department_slug} />
          </div>
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="su-email">Email</Label>
          <Input
            id="su-email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => set("email")(e.target.value)}
            aria-invalid={Boolean(errors.email)}
          />
          <FieldError message={errors.email} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <Label htmlFor="su-password">Password</Label>
            <Input
              id="su-password"
              type="password"
              autoComplete="new-password"
              value={form.password}
              onChange={(e) => set("password")(e.target.value)}
              aria-invalid={Boolean(errors.password)}
            />
            <FieldError message={errors.password} />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="su-confirm">Confirm password</Label>
            <Input
              id="su-confirm"
              type="password"
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              aria-invalid={Boolean(errors.confirm)}
            />
            <FieldError message={errors.confirm} />
          </div>
        </div>
        <FieldError message={formError} />
        <Button type="submit" size="lg" disabled={busy || !accountsAvailable} className="mt-2">
          {busy ? <Loader2 className="animate-spin" /> : <UserPlus />} Create account
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link to="/sign-in" className="font-semibold text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
