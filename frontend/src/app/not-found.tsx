import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center py-20">
      <Container>
        <div className="text-center">
          <h1 className="font-heading text-6xl font-medium text-foreground">
            404
          </h1>
          <p className="mt-4 text-muted">
            The page you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center text-sm font-medium text-foreground hover:text-accent"
          >
            ← Back to Home
          </Link>
        </div>
      </Container>
    </div>
  );
};
