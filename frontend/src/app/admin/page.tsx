import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { LogoutButton } from "@/components/admin/LogoutButton";
import { SITE_CONFIG } from "@/lib/site";
import { Calendar, Users, MessageCircle, Palette, ImageIcon } from "lucide-react";

export default function AdminPage() {
  const statCards = [
    { label: "New Enquiries", value: "0", icon: <MessageCircle size={20} /> },
    { label: "Bookings", value: "0", icon: <Calendar size={20} /> },
    { label: "Services", value: "0", icon: <Palette size={20} /> },
    { label: "Gallery Items", value: "0", icon: <ImageIcon size={20} /> },
    { label: "Students", value: "0", icon: <Users size={20} /> },
  ];

  const navItems = [
    { label: "Dashboard", href: "/admin", icon: "📊" },
    { label: "Services", href: "/admin/services", icon: "💄" },
    { label: "Courses", href: "/admin/courses", icon: "🎓" },
    { label: "Gallery", href: "/admin/gallery", icon: "🖼️" },
    { label: "Testimonials", href: "/admin/testimonials", icon: "💬" },
    { label: "Achievements", href: "/admin/achievements", icon: "🏆" },
    { label: "Bookings", href: "/admin/bookings", icon: "📅" },
    { label: "Enquiries", href: "/admin/enquiries", icon: "📨" },
  ];

  return (
    <div className="min-h-screen bg-ivory">
      <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-sm">
        <Container>
          <div className="flex h-16 items-center justify-between">
            <Link
              href="/admin"
              className="font-heading text-lg font-medium text-foreground"
            >
              {SITE_CONFIG.name} · Admin
            </Link>
            <LogoutButton />
          </div>
        </Container>
      </header>

      <Container>
        <div className="py-8">
          <h1 className="font-heading text-2xl font-medium text-foreground">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-muted">
            Phase 2 — Authentication and full dashboard functionality coming soon.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {statCards.map((card) => (
              <div
                key={card.label}
                className="rounded-xl border border-border bg-background p-4 shadow-sm"
              >
                <div className="flex items-center gap-2 text-accent">
                  {card.icon}
                  <span className="text-xs uppercase tracking-wider text-muted">
                    {card.label}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-xl border border-border bg-background p-6 shadow-sm">
            <h2 className="font-heading text-lg font-medium text-foreground mb-4">
              Management
            </h2>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {navItems.slice(1).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center justify-center gap-2 rounded-lg border border-border bg-cream px-4 py-3 text-center text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  <span aria-hidden="true">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
