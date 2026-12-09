
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  {
    href: "/AppointmentDoctor",
    label: "مدیریت نوبت‌ها",
    description: "مشاهده و مدیریت رزروها",
    icon: "calendar",
  },
  {
    href: "/Setting",
    label: "تنظیمات",
    description: "تنظیمات کسب‌وکار",
    icon: "settings",
  },
] as const;

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: "calendar" | "settings" | "arrow" | "check" | "sparkles" | "layout";
  className?: string;
}) {
  const props = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "calendar":
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="16" rx="3" />
          <path d="M16 3v4M8 3v4M3 10h18" />
          <path d="m9 15 2 2 4-4" />
        </svg>
      );

    case "settings":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="3" />
          <path d="m19.4 15 .1.1 1.1 1.8-1.9 3.2-2.1-.6a8.6 8.6 0 0 1-1.8 1l-.5 2.1h-3.7l-.5-2.1a8.6 8.6 0 0 1-1.8-1l-2.1.6-1.9-3.2 1.1-1.8a8.8 8.8 0 0 1 0-2l-1.1-1.8 1.9-3.2 2.1.6a8.6 8.6 0 0 1 1.8-1l.5-2.1h3.7l.5 2.1a8.6 8.6 0 0 1 1.8 1l2.1-.6 1.9 3.2-1.1 1.8a8.8 8.8 0 0 1 0 2Z" />
        </svg>
      );

    case "arrow":
      return (
        <svg {...props}>
          <path d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
      );

    case "check":
      return (
        <svg {...props}>
          <path d="m5 12 4 4L19 6" />
        </svg>
      );

    case "sparkles":
      return (
        <svg {...props}>
          <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
          <path d="m19 14 1 2.5 2 1-2 1-1 2.5-1-2.5-2-1 2-1 1-2.5Z" />
        </svg>
      );

    case "layout":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M9 3v18M9 9h12" />
        </svg>
      );

    default:
      return null;
  }
}

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="relative z-30 flex w-full shrink-0 flex-col overflow-hidden bg-gradient-to-b from-[#111b39] via-[#172b50] to-[#15263f] text-white md:sticky md:top-0 md:h-screen md:min-h-screen md:w-[270px]">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-24 top-20 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-20 h-64 w-64 rounded-full bg-teal-400/10 blur-3xl" />

      {/* Brand */}
      <div className="relative border-b border-white/[0.08] px-5 py-5 sm:px-7 md:py-7">
        <Link
          href="/AppointmentDoctor"
          className="group flex items-center gap-3"
        >
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-950/30 transition-all duration-300 group-hover:rotate-6 group-hover:scale-105">
            <Icon name="calendar" className="h-6 w-6" />

            <span className="absolute -bottom-1 -left-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#172b50] bg-emerald-400">
              <span className="h-1 w-1 rounded-full bg-white" />
            </span>
          </div>

          <div className="min-w-0">
            <h2 className="text-sm font-black tracking-tight text-white sm:text-base">
              سامانه رزرو آنلاین
            </h2>

            <p className="mt-1 text-[10px] font-medium text-slate-400 sm:text-xs">
              مدیریت هوشمند نوبت‌ها
            </p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <div className="relative flex-1 px-3 py-5 sm:px-4 md:py-8">
        <div className="mb-4 hidden px-3 md:block">
          <p className="text-[10px] font-bold tracking-widest text-slate-500">
            منوی اصلی
          </p>
        </div>

        <nav
          aria-label="منوی پنل مدیریت"
          className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-col md:overflow-visible"
        >
          {links.map((link) => {
            const active =
              pathname === link.href ||
              pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`group relative flex min-w-max items-center gap-3 overflow-hidden rounded-2xl px-3.5 py-3.5 transition-all duration-300 md:w-full md:px-4 ${
                  active
                    ? "bg-gradient-to-l from-indigo-500/25 to-violet-500/20 text-white shadow-lg shadow-black/10 ring-1 ring-white/10"
                    : "text-slate-400 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {/* Active Indicator */}
                {active && (
                  <span className="absolute bottom-3 right-0 top-3 w-[3px] rounded-full bg-gradient-to-b from-indigo-300 to-teal-300" />
                )}

                {/* Icon */}
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                    active
                      ? "bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-md shadow-indigo-950/30"
                      : "bg-white/[0.06] text-slate-400 group-hover:scale-110 group-hover:bg-white/10 group-hover:text-white"
                  }`}
                >
                  <Icon
                    name={link.icon}
                    className="h-5 w-5"
                  />
                </span>

                {/* Label */}
                <span className="min-w-0 flex-1">
                  <span className="block whitespace-nowrap text-xs font-extrabold sm:text-sm">
                    {link.label}
                  </span>

                  <span
                    className={`mt-1 hidden text-[10px] transition-colors md:block ${
                      active
                        ? "text-indigo-200/80"
                        : "text-slate-500 group-hover:text-slate-400"
                    }`}
                  >
                    {link.description}
                  </span>
                </span>

                {/* Active Check */}
                {active && (
                  <span className="hidden h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/10 text-indigo-200 md:flex">
                    <Icon name="check" className="h-3.5 w-3.5" />
                  </span>
                )}

                {!active && (
                  <span className="hidden text-slate-600 transition-all duration-300 group-hover:-translate-x-1 group-hover:text-slate-300 md:block">
                    <Icon name="arrow" className="h-4 w-4" />
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Information Card */}
        <div className="mt-10 hidden md:block">
          <div className="mb-4 px-3">
            <p className="text-[10px] font-bold tracking-widest text-slate-500">
              درباره پنل
            </p>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4">
            <div className="pointer-events-none absolute -left-8 -top-8 h-24 w-24 rounded-full bg-indigo-400/10 blur-2xl" />

            <div className="relative flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-300">
                <Icon name="sparkles" className="h-4 w-4" />
              </span>

              <span className="text-xs font-extrabold text-white">
                مدیریت یکپارچه
              </span>
            </div>

            <p className="relative mt-3 text-[10px] leading-6 text-slate-400">
              نوبت‌ها، برنامه کاری و اطلاعات کسب‌وکار خود را در یک محیط
              ساده و یکپارچه مدیریت کنید.
            </p>

            <div className="relative mt-4 flex items-center gap-2 border-t border-white/[0.08] pt-3">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="text-[10px] font-medium text-slate-400">
                فضای مدیریت کسب‌وکار
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Branding */}
      <div className="relative hidden border-t border-white/[0.08] px-6 py-5 md:block">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] font-bold text-slate-400">
              سامانه مدیریت رزرو
            </p>

            <p className="mt-1 text-[10px] text-slate-600">
              مدیریت آسان‌تر، تجربه بهتر
            </p>
          </div>

          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-teal-300">
            <Icon name="layout" className="h-4 w-4" />
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (prefers-reduced-motion: reduce) {
          aside,
          aside * {
            transition: none !important;
          }
        }
      `}</style>
    </aside>
  );
}
