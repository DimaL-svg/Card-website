'use client';

import Link from "next/link";
import { useState } from "react";
import LogoutButton from "@/components/dashboard/LogoutButton";

export default function DashboardLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const toggleMenu = () => setOpen(!open);

  return (
    <div className="flex min-h-screen">
      {open && (
        <div
          className="fixed inset-0 z-20 bg-black/60 md:hidden"
          onClick={toggleMenu}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-30 flex w-64 shrink-0 flex-col justify-between border-r border-zinc-800 bg-zinc-950 p-4 text-zinc-100 transition-transform duration-300 ease-in-out md:sticky md:top-0 md:h-screen md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="mb-8 flex items-center justify-between px-2">
            <span className="text-sm font-bold tracking-wider uppercase text-zinc-400">
              Admin
            </span>
            <button
              onClick={toggleMenu}
              className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white md:hidden"
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>

          <nav className="flex flex-col space-y-1.5">
            <Link
              href="/dashboard"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-zinc-900 hover:text-white"
            >
              Dashboard
            </Link>
            <Link
              href="/dashboard/Projects"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-zinc-900 hover:text-white"
            >
              Projects
            </Link>
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-zinc-900 hover:text-white"
            >
              Home
            </Link>
          </nav>
        </div>

        <div className="border-t border-zinc-800 pt-4">
          <LogoutButton />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-zinc-800 bg-zinc-950/80 px-6 backdrop-blur">
          <button
            onClick={toggleMenu}
            className="-ml-2 rounded-lg p-2 text-zinc-400 hover:bg-zinc-900 hover:text-white md:hidden"
            aria-label="Open menu"
          >
            ☰
          </button>
          <div className="text-sm font-medium text-zinc-200">Dashboard</div>
        </header>

        <div className="flex-1">
          {children}
        </div>
      </div>
    </div>
  );
}