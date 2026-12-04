import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, LogOut } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared";
import { Avatar } from "@/components/PersonCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/misc";
import { departmentName } from "@/data/departments";
import { useAuth } from "@/hooks/useAuth";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { quickLinks } from "@/lib/navigation";

export default function Account() {
  useDocumentTitle("My account");
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();

  const onSignOut = async () => {
    await signOut();
    toast.success("You've been signed out.");
    navigate("/");
  };

  return (
    <>
      <PageHeader eyebrow="My account" title={`Hello, ${profile?.full_name.split(" ")[0] ?? "there"}`} />
      <section className="container grid gap-8 py-12 md:py-16 lg:grid-cols-[360px_1fr]">
        <div className="h-fit rounded-xl border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <Avatar name={profile?.full_name ?? "Student"} />
            <div className="min-w-0">
              <p className="truncate text-lg font-bold text-primary-dark">{profile?.full_name}</p>
              <p className="truncate text-sm text-muted-foreground">{user?.email}</p>
            </div>
          </div>
          <dl className="mt-6 grid gap-3 text-sm">
            <div className="flex justify-between gap-4 border-b pb-3">
              <dt className="text-muted-foreground">Matric number</dt>
              <dd className="font-semibold">{profile?.matric_number || "N/A"}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b pb-3">
              <dt className="text-muted-foreground">Department</dt>
              <dd className="text-right font-semibold">
                {profile?.department_slug ? departmentName(profile.department_slug) : "N/A"}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Level</dt>
              <dd>{profile?.level ? <Badge variant="yellow">{profile.level} Level</Badge> : "N/A"}</dd>
            </div>
          </dl>
          <Button variant="outline" className="mt-6 w-full" onClick={onSignOut}>
            <LogOut /> Sign out
          </Button>
        </div>

        <div>
          <h2 className="mb-5 text-2xl font-extrabold text-primary-dark">Your shortcuts</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {quickLinks.map((q) => {
              const Icon = q.icon!;
              return (
                <Link
                  key={q.label}
                  to={q.to}
                  className="group flex items-center gap-4 rounded-lg border bg-card p-5 transition-all hover:border-primary/30 hover:shadow-brand"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold text-primary-dark">{q.label}</span>
                    <span className="block text-xs text-muted-foreground">{q.description}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-primary opacity-0 transition-opacity group-hover:opacity-100" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
