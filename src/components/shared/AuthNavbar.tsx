import Link from "next/link";

import { Shield } from "lucide-react";
import { Container } from "./Container";


export function AuthNavbar() {
  return (
    <header className="border-b bg-background">
      <Container className="flex h-16 items-center justify-between">
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          ← Kembali
        </Link>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Shield size={16} />

          Sesi anonim
        </div>
      </Container>
    </header>
  );
}