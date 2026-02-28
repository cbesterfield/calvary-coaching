import { withAuth } from "@workos-inc/authkit-nextjs";
import Link from "next/link";

export default async function DashboardPage() {
  const { user } = await withAuth({ ensureSignedIn: true });
  const firstName = user?.firstName ?? user?.email?.split("@")[0] ?? "Athlete";

  return (
    <div>
      {/* Header */}
      <div className="mb-12">
        <p className="text-accent text-xs font-semibold uppercase tracking-[0.3em] mb-2">
          Welcome back
        </p>
        <h1 className="font-display text-[clamp(2rem,5vw,4rem)] text-white">
          HEY, {firstName.toUpperCase()}.
        </h1>
        <p className="text-text-muted mt-2">
          Your coaching hub — check your program, track progress, and stay in touch.
        </p>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-4 mb-12">
        {[
          {
            label: "This Week's Program",
            value: "Available in TrainingPeaks",
            accent: true,
            description: "Your workouts for the week are ready.",
          },
          {
            label: "Next Check-in",
            value: "Check your messages",
            accent: false,
            description: "Cole will reach out to schedule your weekly review.",
          },
          {
            label: "Coaching Status",
            value: "Active",
            accent: false,
            description: "Your coaching package is active and running.",
          },
        ].map((card) => (
          <div
            key={card.label}
            className={`p-6 border ${
              card.accent ? "border-accent bg-accent/5" : "border-border bg-bg-card"
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-text-dim mb-2">
              {card.label}
            </p>
            <p className={`text-lg font-semibold mb-1 ${card.accent ? "text-accent" : "text-white"}`}>
              {card.value}
            </p>
            <p className="text-xs text-text-dim">{card.description}</p>
          </div>
        ))}
      </div>

      {/* Quick Links */}
      <div className="border-t border-border pt-12">
        <h2 className="font-display text-2xl text-white mb-6">QUICK LINKS</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            {
              title: "Contact Cole",
              description: "Have a question? Send a message.",
              href: "/contact",
            },
            {
              title: "View Coaching Packages",
              description: "Upgrade or change your coaching tier.",
              href: "/coaching",
            },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex items-center justify-between p-6 border border-border hover:border-accent/40 bg-bg-card transition-all duration-300"
            >
              <div>
                <p className="font-semibold text-white mb-1">{link.title}</p>
                <p className="text-xs text-text-dim">{link.description}</p>
              </div>
              <span className="text-text-dim group-hover:text-accent transition-colors duration-200 text-sm">→</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
