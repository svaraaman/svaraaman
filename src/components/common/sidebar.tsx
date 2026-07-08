"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  FileText,
  Shield,
} from "lucide-react";
import NavItem from "./nav-item";
import LogoutButton from "./logout-button";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="
      fixed
      left-0
      top-0
      h-screen
      w-72
      border-r
      border-[#E5DED0]
      bg-white
      flex
      flex-col
    "
    >
      <div className="border-b border-[#E5DED0] p-6">
        <Link
          href="/admin/dashboard"
          className="flex items-center gap-3"
        >
          <div className="rounded-xl bg-[#6E8567] p-2">
            <Shield
              className="text-white"
              size={20}
            />
          </div>

          <div>
            <h2 className="font-bold">
              SvaraAman
            </h2>

            <p className="text-xs text-neutral-500">
              Counselor Portal
            </p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <NavItem
          href="/admin/dashboard"
          active={pathname === "/admin/dashboard"}
          icon={<LayoutDashboard size={18} />}
        >
          Dashboard
        </NavItem>

        <NavItem
          href="/admin/report"
          active={pathname.startsWith("/admin/reports")}
          icon={<FileText size={18} />}
        >
          Reports
        </NavItem>
      </nav>

      <div className="border-t border-[#E5DED0] p-4">
        <LogoutButton />
      </div>
    </aside>
  );
}