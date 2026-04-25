import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Techstream Group" },
      {
        name: "description",
        content:
          "Techstream Group is a holding company with two specialized engineering divisions, serving manufacturers in 30+ countries since 2003.",
      },
      { property: "og:title", content: "About Techstream Group" },
      { property: "og:description", content: "Two decades of engineering across chocolate and industrial machinery." },
    ],
  }),
  component: AboutPage,
});

const milestones = [
  { year: "2003", text: "Techstream Group founded in Ahmedabad, India." },
  { year: "2008", text: "First international export — chocolate line to the Middle East." },
  { year: "2015", text: "500th machine delivered worldwide." },
  { year: "2020", text: "Global presence across 30+ countries." },
];

const team = [
  { initials: "RP", name: "Rajesh Patel", role: "Founder & Managing Director" },
  { initials: "MS", name: "Meera Shah", role: "Head of Engineering" },
  { initials: "VK", name: "Vikram Kumar", role: "Director, Chocolate Division" },
  { initials: "AN", name: "Anita Nair", role: "Director, Machineries Division" },
];

function AboutPage() {
  return (
    <SiteLayout>
      <section className="container mx-auto px-4 py-20 md:px-6 md:py-28">
        <div className="max-w-3xl">
          <div className="text-sm font-semibold uppercase tracking-wider text-accent">About Us</div>
          <h1 className="mt-3 font-display text-5xl font-bold text-foreground md:text-6xl">
            Two divisions. One engineering DNA.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Techstream Group is a privately held engineering company headquartered in Ahmedabad, India.
            We operate two specialized divisions — Techstream Chocolate Solutions and Techstream
            Machineries — each focused on delivering precision-built equipment to manufacturers
            worldwide.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-8">
            <div className="text-xs font-semibold uppercase tracking-wider text-accent">Mission</div>
            <h3 className="mt-2 font-display text-2xl font-bold text-foreground">Our Mission</h3>
            <p className="mt-3 text-muted-foreground">
              To engineer machinery that helps manufacturers produce better, faster, and more
              reliably — combining decades of mechanical expertise with modern automation.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-8">
            <div className="text-xs font-semibold uppercase tracking-wider text-accent">Vision</div>
            <h3 className="mt-2 font-display text-2xl font-bold text-foreground">Our Vision</h3>
            <p className="mt-3 text-muted-foreground">
              To be the most trusted engineering partner for confectionery and heavy industry
              manufacturers across emerging and established markets.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-muted/40 py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-sm font-semibold uppercase tracking-wider text-accent">Milestones</div>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">Our Journey</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {milestones.map((m) => (
              <div key={m.year} className="relative rounded-xl border border-border bg-card p-6">
                <div className="font-display text-3xl font-bold text-accent">{m.year}</div>
                <p className="mt-2 text-sm text-muted-foreground">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20 md:px-6">
        <div className="text-sm font-semibold uppercase tracking-wider text-accent">Leadership</div>
        <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">Meet the team</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((t) => (
            <div key={t.name} className="rounded-xl border border-border bg-card p-6 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full gradient-navy font-display text-xl font-bold text-primary-foreground">
                {t.initials}
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{t.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t.role}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
