import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import fassaLogo from "@/assets/fssa-logo.jpg";
import { Button } from "@/components/ui/button";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("Page not found");
  return (
    <section className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <img src={fassaLogo} alt="" className="mb-6 h-20 w-20 rounded-full opacity-90 ring-4 ring-secondary" />
      <p className="font-display text-7xl font-extrabold text-primary">404</p>
      <h1 className="mt-2 text-2xl font-bold text-primary-dark">This page isn't in our space</h1>
      <p className="mt-2 max-w-md text-muted-foreground">
        The page you're looking for may have moved or no longer exists.
      </p>
      <Button asChild className="mt-8">
        <Link to="/">
          <ArrowLeft /> Back to home
        </Link>
      </Button>
    </section>
  );
}
