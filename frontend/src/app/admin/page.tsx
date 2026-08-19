import Link from "next/link";
import { Container } from "@/components/ui/Container";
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
                className="rounded-xl bg-background p-4 shadow"
              >
                <div className="flex items-center gap-2 text-accent">
                  {card.icon}
                  <span className="text-xs uppercase tracking-wider text-muted">
                    {card.label}
                  </span>
                </div>
                <p className="mt-2 font-heading text-2xl font-medium text-foreground">
                  {card.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-xl bg-background p-6 shadow">
            <h2 className="font-heading text-lg font-medium text-foreground mb-4">
              Management
            </h2>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {navItems.slice(1).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-2 rounded-lg bg-cream px-4 py-3 text-center text-sm font-medium text-foreground hover:bg-cream/80"
                >
                  <span>{item.icon}</span>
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
