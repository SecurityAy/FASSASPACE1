import { PageHeader, FadeIn, ErrorState, EmptyState, SectionHeading } from "@/components/shared";
import { PersonCard } from "@/components/PersonCard";
import { Skeleton } from "@/components/ui/misc";
import { useFacultyExecutives } from "@/hooks/useFacultyData";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { site } from "@/lib/site";
import { LeadershipNav } from "./LeadershipNav";

export default function FacultyExecutives() {
  useDocumentTitle("Faculty Executives");
  const { data, isLoading, error } = useFacultyExecutives();
  const [principal, ...rest] = data ?? [];

  return (
    <>
      <PageHeader
        eyebrow="Leadership"
        title="Faculty Executives"
        description={`Meet the ${site.currentSession} FASSA Executive Council: the elected students who run the association day to day.`}
      />
      <LeadershipNav />
      <section className="container py-12 md:py-16">
        {error && <ErrorState message={(error as Error).message} />}
        {isLoading && (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-44" />
            ))}
          </div>
        )}
        {!isLoading && !error && !data?.length && (
          <EmptyState title="No executives listed yet" description="Check back after the council is published." />
        )}

        {principal && (
          <FadeIn className="mb-10">
            <div className="mx-auto max-w-xl">
              <PersonCard
                name={principal.name}
                position={principal.position}
                portfolio={principal.portfolio}
                subtitle={[principal.department, principal.level && `${principal.level} Level`]
                  .filter(Boolean)
                  .join(" · ")}
                responsibilities={principal.responsibilities}
                email={principal.email}
                phone={principal.phone}
                imageUrl={principal.image_url}
                featured
              />
            </div>
          </FadeIn>
        )}

        {rest.length > 0 && (
          <>
            <SectionHeading title="Executive Council" eyebrow={`${rest.length + 1} officers`} />
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((e, i) => (
                <FadeIn key={e.id} delay={(i % 3) * 0.06}>
                  <PersonCard
                    name={e.name}
                    position={e.position}
                    portfolio={e.portfolio}
                    subtitle={[e.department, e.level && `${e.level} Level`].filter(Boolean).join(" · ")}
                    responsibilities={e.responsibilities}
                    email={e.email}
                    phone={e.phone}
                    imageUrl={e.image_url}
                  />
                </FadeIn>
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
