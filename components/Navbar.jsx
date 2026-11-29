"use client";

import Link from "next/link";
import { IconBuilding, IconRefresh, IconCamera } from "./Icons";

export default function Navbar({
  subtitle = "Monitoring & Peminjaman Ruang Kuliah Real-time",
  demoMode = false,
  lastUpdated = null,
  loading = false,
  onRefresh = null,
  actionType = "verify", // "verify" | "back"
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E5E5E5] bg-white/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <img
          src="/logo spacetrack.png"
          alt="FST-Spacetrack"
          className="h-14 w-auto object-contain mix-blend-multiply"
        />
        {demoMode && (
          <span className="rounded-full bg-[#FCA311] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#14213D]">
            Simulasi
          </span>
        )}
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          {lastUpdated && (
            <span className="hidden md:inline-flex items-center gap-1.5 text-xs text-[#14213D]/60">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Diperbarui{" "}
              {lastUpdated.toLocaleTimeString("id-ID", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          )}

          {onRefresh && (
            <button
              type="button"
              onClick={onRefresh}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E5E5] bg-white px-3 py-2 text-xs font-semibold text-[#14213D] hover:bg-[#E5E5E5] transition-colors"
              title="Segarkan data ruangan"
            >
              <IconRefresh
                className={`w-4 h-4 ${loading ? "animate-spin text-[#FCA311]" : ""}`}
              />
              <span className="hidden sm:inline">Segarkan</span>
            </button>
          )}

          {actionType === "verify" ? (
            <Link
              href="/verify"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#14213D] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#14213D]/90 transition-colors shadow-2xs"
            >
              <IconCamera className="w-4 h-4" />
              <span>Verifikasi Check-in</span>
            </Link>
          ) : (
            <Link
              href="/"
              className="rounded-xl border border-[#E5E5E5] px-3.5 py-2 text-xs font-semibold text-[#14213D] hover:bg-[#E5E5E5] transition-colors"
            >
              Kembali ke Dashboard
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
