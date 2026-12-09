
"use client";

import { useState } from "react";
import Link from "next/link";
import AddressMapModal from "./../../../component/Address";

const workingHours = [
  { day: "شنبه تا سه‌شنبه", time: "۱۶:۰۰ تا ۲۱:۰۰", closed: false },
  { day: "چهارشنبه", time: "۰۹:۰۰ تا ۱۳:۰۰", closed: false },
  { day: "پنجشنبه و جمعه", time: "تعطیل", closed: true },
];

const provider = {
  name: "نام مجموعه یا ارائه‌دهنده خدمات",
  category: "ارائه‌دهنده خدمات تخصصی",
  description:
    "خدمات مورد نظر خود را به‌آسانی و بدون نیاز به تماس تلفنی رزرو کنید. زمان دلخواهتان را انتخاب کنید و مراحل ثبت نوبت را به‌صورت آنلاین انجام دهید.",
  address: "[آدرس کامل مجموعه]",
  phone: "[شماره تماس مجموعه]",
};

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name:
    | "calendar"
    | "clock"
    | "check"
    | "arrow"
    | "map"
    | "phone"
    | "location"
    | "sparkles"
    | "user"
    | "shield"
    | "chevron"
    | "ticket"
    | "info"
    | "sun"
    | "calendar-check";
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
        </svg>
      );

    case "clock":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );

    case "check":
      return (
        <svg {...props}>
          <path d="m5 12 4 4L19 6" />
        </svg>
      );

    case "arrow":
      return (
        <svg {...props}>
          <path d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
      );

    case "map":
      return (
        <svg {...props}>
          <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" />
          <path d="M9 3v15m6-12v15" />
        </svg>
      );

    case "phone":
      return (
        <svg {...props}>
          <path d="M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 3a13 13 0 0 1-6-6l3-2-3-6Z" />
        </svg>
      );

    case "location":
      return (
        <svg {...props}>
          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );

    case "sparkles":
      return (
        <svg {...props}>
          <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
          <path d="m19 14 1 2.5 2 1-2 1-1 2.5-1-2.5-2-1 2-1 1-2.5Z" />
        </svg>
      );

    case "user":
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="4" />
          <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
        </svg>
      );

    case "shield":
      return (
        <svg {...props}>
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );

    case "chevron":
      return (
        <svg {...props}>
          <path d="m9 18 6-6-6-6" />
        </svg>
      );

    case "ticket":
      return (
        <svg {...props}>
          <path d="M2 9a3 3 0 0 0 0 6v3a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3a3 3 0 0 1 0-6V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v3Z" />
          <path d="M13 5v2m0 4v2m0 4v2" />
        </svg>
      );

    case "info":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5m0-8h.01" />
        </svg>
      );

    case "sun":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </svg>
      );

    case "calendar-check":
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="16" rx="3" />
          <path d="M16 3v4M8 3v4M3 10h18m5 5 2 2 4-4" />
        </svg>
      );

    default:
      return null;
  }
}

const bookingSteps = [
  {
    number: "۰۱",
    title: "انتخاب زمان",
    description: "روز و ساعت مناسب خود را انتخاب کنید.",
    icon: "calendar" as const,
  },
  {
    number: "۰۲",
    title: "تکمیل اطلاعات",
    description: "اطلاعات تماس خود را وارد کنید.",
    icon: "user" as const,
  },
  {
    number: "۰۳",
    title: "تأیید رزرو",
    description: "اطلاعات رزرو خود را دریافت کنید.",
    icon: "check" as const,
  },
];

export default function DoctorPage() {
  const [isMapOpen, setIsMapOpen] = useState(false);

  const [activeDay, setActiveDay] = useState<number | null>(null);

  const clinicAddress = provider.address;

  return (
    <div
      dir="rtl"
      className="flex min-h-screen flex-col overflow-x-hidden bg-[#f7f8fc] text-right text-slate-800"
    >
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-4 px-4 sm:h-[76px] sm:px-6 lg:px-8">
          <Link href="/LandingPage" className="group flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-200 transition-transform duration-300 group-hover:rotate-6">
              <Icon name="calendar-check" className="h-5 w-5" />
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-black text-slate-900 sm:text-base">
                سیستم رزرو آنلاین
              </p>

              <p className="mt-0.5 truncate text-[10px] text-slate-400 sm:text-xs">
                تجربه‌ای آسان برای رزرو خدمات
              </p>
            </div>
          </Link>

          <Link
            href="/Tracking"
            className="group flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 sm:h-11 sm:px-5 sm:text-sm"
          >
            <Icon name="ticket" className="h-4 w-4" />
            پیگیری رزرو
          </Link>
        </div>
      </header>

      <main className="relative flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-l from-[#111b39] via-[#203a67] to-[#176d72]">
          <div className="pointer-events-none absolute -left-20 -top-32 h-96 w-96 rounded-full border-[55px] border-white/[0.04]" />

          <div className="pointer-events-none absolute -left-12 bottom-[-150px] h-96 w-96 rounded-full bg-teal-300/10 blur-3xl" />

          <div className="pointer-events-none absolute right-[45%] top-[-120px] h-80 w-80 rounded-full bg-indigo-400/10 blur-3xl" />

          <div className="relative mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="max-w-[720px]">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold text-teal-100 backdrop-blur-md">
                <Icon name="sparkles" className="h-4 w-4" />
                سامانه هوشمند رزرو نوبت
              </div>

              <h1 className="text-3xl font-black leading-[1.7] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[54px]">
                {provider.name}
              </h1>

              <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-xs font-bold text-teal-100 sm:text-sm">
                <Icon name="shield" className="h-4 w-4" />
                {provider.category}
              </div>

              <p className="mt-6 max-w-[610px] text-sm leading-8 text-slate-200/80 sm:text-base sm:leading-9">
                {provider.description}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/ChooseTime"
                  className="group flex h-[54px] items-center justify-center gap-3 rounded-2xl bg-white px-8 text-sm font-black text-indigo-700 shadow-xl shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-50 hover:shadow-2xl"
                >
                  <Icon name="calendar" className="h-5 w-5" />

                  رزرو نوبت آنلاین

                  <Icon
                    name="arrow"
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
                  />
                </Link>

                <Link
                  href="/Tracking"
                  className="flex h-[54px] items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-7 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20"
                >
                  <Icon name="ticket" className="h-4 w-4" />
                  پیگیری رزرو قبلی
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-slate-200/80">
                <span className="flex items-center gap-2">
                  <Icon name="check" className="h-4 w-4 text-emerald-300" />
                  رزرو آنلاین
                </span>

                <span className="flex items-center gap-2">
                  <Icon name="check" className="h-4 w-4 text-emerald-300" />
                  انتخاب زمان دلخواه
                </span>

                <span className="flex items-center gap-2">
                  <Icon name="check" className="h-4 w-4 text-emerald-300" />
                  پیگیری آسان
                </span>
              </div>
            </div>

            {/* Decorative Hero Card */}
            <div className="pointer-events-none absolute left-8 top-1/2 hidden -translate-y-1/2 lg:block xl:left-16">
              <div className="relative flex h-[270px] w-[270px] items-center justify-center rounded-[55px] border border-white/10 bg-white/[0.05] shadow-2xl backdrop-blur-sm">
                <div className="absolute inset-5 rounded-[42px] border border-white/10" />

                <div className="flex h-36 w-36 items-center justify-center rounded-[38px] bg-gradient-to-br from-white/20 to-white/5 text-white shadow-inner">
                  <Icon name="calendar-check" className="h-20 w-20" />
                </div>

                <div className="absolute -bottom-5 -right-7 flex items-center gap-3 rounded-2xl border border-white/10 bg-white px-4 py-3 text-slate-800 shadow-xl">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Icon name="check" className="h-5 w-5" />
                  </span>

                  <div>
                    <p className="text-xs font-black">رزرو آسان</p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      فقط چند مرحله ساده
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">

          {/* Section Heading */}
          <div className="mb-7">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-indigo-600">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
              اطلاعات مجموعه
            </div>

            <h2 className="mt-2 text-xl font-black text-slate-900 sm:text-2xl">
              قبل از رزرو، بیشتر آشنا شوید
            </h2>

            <p className="mt-2 text-sm leading-7 text-slate-500">
              اطلاعات مورد نیاز برای برنامه‌ریزی و انتخاب زمان مناسب.
            </p>
          </div>

          {/* Information Cards */}
          <section className="grid gap-5 md:grid-cols-2">

            {/* Working Hours */}
            <div className="group overflow-hidden rounded-[26px] border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/50">
              <div className="flex items-center justify-between border-b border-slate-100 p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-transform duration-300 group-hover:scale-110">
                    <Icon name="clock" className="h-5 w-5" />
                  </div>

                  <div>
                    <h3 className="text-base font-black text-slate-900">
                      ساعات کاری
                    </h3>

                    <p className="mt-1 text-[11px] text-slate-400">
                      زمان فعالیت مجموعه
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-bold text-emerald-700">
                  برنامه هفتگی
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <ul>
                  {workingHours.map((item, index) => (
                    <li
                      key={item.day}
                      className={`flex items-center justify-between gap-3 py-4 ${
                        index !== workingHours.length - 1
                          ? "border-b border-slate-100"
                          : ""
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            item.closed
                              ? "bg-rose-400"
                              : "bg-emerald-500"
                          }`}
                        />

                        <span className="text-sm font-bold text-slate-600">
                          {item.day}
                        </span>
                      </div>

                      <span
                        className={`rounded-lg px-3 py-2 text-xs font-extrabold ${
                          item.closed
                            ? "bg-rose-50 text-rose-600"
                            : "bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        {item.time}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex items-start gap-2 rounded-xl bg-slate-50 p-3">
                  <Icon
                    name="info"
                    className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500"
                  />

                  <p className="text-[11px] leading-6 text-slate-500">
                    برای اطلاع از زمان‌های خالی، وارد بخش رزرو آنلاین شوید.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact and Address */}
            <div className="group overflow-hidden rounded-[26px] border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/50">
              <div className="flex items-center justify-between border-b border-slate-100 p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600 transition-transform duration-300 group-hover:scale-110">
                    <Icon name="location" className="h-5 w-5" />
                  </div>

                  <div>
                    <h3 className="text-base font-black text-slate-900">
                      موقعیت و اطلاعات تماس
                    </h3>

                    <p className="mt-1 text-[11px] text-slate-400">
                      راه‌های ارتباط با مجموعه
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-violet-50 px-3 py-1.5 text-[10px] font-bold text-violet-600">
                  اطلاعات تماس
                </span>
              </div>

              <div className="space-y-5 p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-500">
                    <Icon name="map" className="h-5 w-5" />
                  </span>

                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-400">
                      آدرس مجموعه
                    </p>

                    <p className="mt-2 text-sm font-extrabold leading-7 text-slate-800">
                      {provider.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-500">
                    <Icon name="phone" className="h-5 w-5" />
                  </span>

                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-400">
                      شماره تماس
                    </p>

                    <p dir="ltr" className="mt-2 text-left text-sm font-extrabold text-slate-800">
                      {provider.phone}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsMapOpen(true)}
                  className="group/map flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-indigo-100 bg-indigo-50/60 text-sm font-bold text-indigo-700 transition-all duration-200 hover:border-indigo-200 hover:bg-indigo-100"
                >
                  <Icon name="location" className="h-4 w-4" />
                  مشاهده موقعیت و مسیریابی

                  <Icon
                    name="arrow"
                    className="h-4 w-4 transition-transform duration-200 group-hover/map:-translate-x-1"
                  />
                </button>
              </div>
            </div>
          </section>

          {/* Booking Steps */}
          <section className="mt-12 sm:mt-16">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1.5 text-[11px] font-bold text-indigo-600">
                <Icon name="sparkles" className="h-3.5 w-3.5" />
                سریع و آسان
              </div>

              <h2 className="mt-4 text-xl font-black text-slate-900 sm:text-2xl">
                چطور نوبت خود را رزرو کنید؟
              </h2>

              <p className="mt-2 text-xs leading-7 text-slate-400 sm:text-sm">
                فقط با انجام سه مرحله ساده، رزرو خود را ثبت کنید.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {bookingSteps.map((step, index) => (
                <div
                  key={step.number}
                  className="step-card group relative rounded-[24px] border border-slate-100 bg-white p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-100 hover:shadow-lg sm:p-6"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="absolute left-4 top-4 text-xs font-black text-slate-200">
                    {step.number}
                  </div>

                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-50 to-violet-50 text-indigo-600 transition-all duration-300 group-hover:scale-110 group-hover:from-indigo-100 group-hover:to-violet-100">
                    <Icon
                      name={step.icon}
                      className="h-7 w-7"
                    />
                  </div>

                  <h3 className="mt-5 text-sm font-black text-slate-800">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-slate-400">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Bottom CTA */}
          <section className="relative mt-12 overflow-hidden rounded-[28px] bg-gradient-to-l from-[#111b39] via-[#203a67] to-[#176d72] px-5 py-8 text-center shadow-xl shadow-slate-200/70 sm:mt-16 sm:px-10 sm:py-10">
            <div className="pointer-events-none absolute -left-12 -top-20 h-60 w-60 rounded-full border-[30px] border-white/[0.04]" />
            <div className="pointer-events-none absolute bottom-[-90px] right-1/2 h-48 w-48 translate-x-1/2 rounded-full bg-teal-300/10 blur-3xl" />

            <div className="relative">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-teal-100">
                <Icon name="calendar-check" className="h-7 w-7" />
              </div>

              <h2 className="mt-5 text-xl font-black text-white sm:text-2xl">
                آماده ثبت نوبت خود هستید؟
              </h2>

              <p className="mx-auto mt-3 max-w-[450px] text-xs leading-7 text-slate-200/75 sm:text-sm">
                زمان مناسب خود را انتخاب کنید و در چند مرحله ساده
                رزرو خود را تکمیل کنید.
              </p>

              <Link
                href="/ChooseTime"
                className="group mt-6 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-white px-8 text-sm font-black text-indigo-700 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-50 hover:shadow-xl sm:w-auto"
              >
                شروع رزرو آنلاین

                <Icon
                  name="arrow"
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
                />
              </Link>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <Icon name="calendar-check" className="h-4 w-4" />
            </span>

            <span className="text-xs font-extrabold text-slate-700">
              سیستم رزرو آنلاین
            </span>
          </div>

          <p className="text-center text-[10px] text-slate-400">
            تجربه‌ای آسان، سریع و مطمئن برای رزرو خدمات
          </p>

          <Link
            href="/Tracking"
            className="text-xs font-bold text-indigo-600 transition hover:text-violet-700"
          >
            پیگیری رزرو
          </Link>
        </div>
      </footer>

      {/* Map Modal */}
      <AddressMapModal
        open={isMapOpen}
        address={clinicAddress}
        onClose={() => setIsMapOpen(false)}
      />

      {/* Animations */}
      <style jsx>{`
        @keyframes hero-enter {
          from {
            opacity: 0;
            transform: translateY(20px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes step-enter {
          from {
            opacity: 0;
            transform: translateY(16px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .step-card {
          animation: step-enter 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .step-card {
            animation: none;
            transition: none;
          }
        }
      `}</style>
    </div>
  );
}
