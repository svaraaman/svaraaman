"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Container } from "./Container";
import { Logo } from "./Logo";

export function PublicNavbar() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/#how-it-works">
            Cara Kerja
          </Link>

          <Link href="/#protection">
            Perlindungan
          </Link>

          <Link href="/#faq">
            FAQ
          </Link>

          <Link href="/admin/login">
            Portal Konselor
          </Link>
        </nav>

        <Button asChild>
          <Link href="/report">
            Lapor Sekarang
          </Link>
        </Button>
      </Container>
    </header>
  );
}