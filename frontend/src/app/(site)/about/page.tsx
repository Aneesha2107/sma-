import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ACHIEVEMENTS, BUSINESS_STATS } from "@/lib/data";
import { ACHIEVEMENT_TYPE_LABELS } from "@/lib/achievement-utils";

export default function AboutPage() {
  const verifiedAchievements = ACHIEVEMENTS;

  return (
    <div className="py-16">
      <Container>
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <div className="relative mx-auto mb-8 aspect-[4/5] w-48 overflow-hidden rounded-2xl bg-cream">
              <div className="flex h-full w-full items-center justify-center">
                <span className="text-xs text-muted">Artist Photo Pending</span>
              </div>
            </div>
            <h1 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              The Artist Behind Shila&apos;s Makeover &amp; Academy
            </h1>
            <p className="mt-4 text-muted">
              Professional Makeup Artist &middot; Beautician &middot; Educator &middot; Entrepreneur
            </p>
          </div>

          <div className="prose prose-sm max-w-none text-muted">
            <p>
              {/* Journey — placeholder, editable later */}
              <strong>The Journey</strong> — Placeholder content. This section will
              tell the story of Shila&apos;s journey from discovering her passion for
              beauty to building a full-service studio and academy in Yavatmal.
            </p>

            <p>
              <strong>Expertise</strong> — Placeholder content. Details about her
              specialities in bridal, HD, and party makeup, as well as her beauty
              and skincare expertise, will be shared here.
            </p>

            <p>
              <strong>Teaching &amp; the Academy</strong> — Placeholder content.
              Insights into how she transitioned into education and what drives
              her to mentor the next generation of makeup artists.
            </p>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-2 gap-4 border-y border-border py-8 sm:grid-cols-4">
            {BUSINESS_STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-heading text-2xl font-medium text-foreground">
                  {stat.value}
                </p>
                <p className="text-xs uppercase tracking-wider text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Credentials/Achievements */}
          <div className="mt-12">
            <h2 className="font-heading text-2xl font-medium text-foreground">
              Credentials &amp; Achievements
            </h2>
            <p className="mt-2 text-xs text-muted">
              Only verified achievements are listed here. New entries will be
              added once confirmed by the business owner.
            </p>

            {verifiedAchievements.length > 0 ? (
              <div className="mt-6 space-y-4">
                {verifiedAchievements.map((a) => (
                  <div
                    key={a.id}
                    className={`rounded-lg border border-border p-4 ${
                      a.verified ? "bg-cream" : "bg-cream/50"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-medium text-foreground">{a.title}</h3>
                        {a.description && (
                          <p className="mt-1 text-sm text-muted">{a.description}</p>
                        )}
                        {a.date && (
                          <p className="mt-1 text-xs text-muted">{a.date}</p>
                        )}
                      </div>
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs ${
                          a.verified
                            ? "bg-accent/10 text-accent"
                            : "bg-border text-muted"
                        }`}
                      >
                        {ACHIEVEMENT_TYPE_LABELS[a.type]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-muted">
                No achievements listed yet. Check back soon.
              </p>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}
