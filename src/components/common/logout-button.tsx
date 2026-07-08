"use client";

import { signOut } from "next-auth/react";

export default function LogoutButton() {
  return (
    <button
      onClick={() =>
        signOut({
          callbackUrl: "/admin/login",
        })
      }
      className="
      w-full
      rounded-xl
      bg-red-50
      py-3
      font-medium
      text-red-600
      transition
      hover:bg-red-100
    "
    >
      Logout
    </button>
  );
}