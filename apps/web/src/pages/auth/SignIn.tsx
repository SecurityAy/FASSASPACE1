import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { Eye, EyeOff, Loader2, LogIn } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label } from "@/components/ui/form-controls";
import { useAuth } from "@/hooks/useAuth";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { AuthShell } from "./AuthShell";

function getInternalRedirect(path: string | null) {
  if (!path) return "/account";
  try {
    const target = new URL(path, window.location.origin);
    if (target.origin !== window.location.origin) return "/account";
    return `${target.pathname}${target.search}${target.hash}`;
  } catch {
    return "/account";
  }
}

export default function SignIn() {
  useDocumentTitle("Sign in");
  const { signIn, user, accountsAvailable } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const redirect = getInternalRedirect(params.get("redirect"));

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={redirect} replace />;

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Enter your email and password.");
      return;
    }
    setBusy(true);
    setError(undefined);
    try {
      await signIn(email, password);
      toast.success("Welcome back!");
      navigate(redirect, { replace: true });
    } catch (err) {
      setError((err as Error).message || "Sign in failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell title="Sign in" subtitle="Welcome back to FASSA Space.">
      <form onSubmit={onSubmit} noValidate className="grid gap-5" aria-label="Sign in form">
        <div className="grid gap-1.5">
          <Label htmlFor="si-email">Email</Label>
          <Input
            id="si-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="si-password">Password</Label>
          <div className="relative">
            <Input
              id="si-password"
              type={show ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pr-11"
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary"
              aria-label={show ? "Hide password" : "Show password"}
            >
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <FieldError message={error} />
        <Button type="submit" size="lg" disabled={busy || !accountsAvailable}>
          {busy ? <Loader2 className="animate-spin" /> : <LogIn />} Sign in
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          New to FASSA Space?{" "}
          <Link to="/sign-up" className="font-semibold text-primary hover:underline">
            Create an account
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
