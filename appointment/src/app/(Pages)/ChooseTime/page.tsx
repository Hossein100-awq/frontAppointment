
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const toFa = (value: string | number) =>
  String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);

const days = [
  { name: "شنبه", date: 2, month: "آبان", booked: ["16:30"] },
  { name: "یکشنبه", date: 3, month: "آبان", booked: ["17:30", "20:00"] },
  { name: "دوشنبه", date: 4, month: "آبان", booked: ["16:00", "18:30"] },
  { name: "سه‌شنبه", date: 5, month: "آبان", booked: [] },
  { name: "چهارشنبه", date: 6, month: "آبان", booked: ["19:00"] },
];

const times = [
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
];

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name:
    | "arrow"
    | "calendar"
    | "clock"
    | "check"
    | "sparkles"
    | "chevron"
    | "sun"
    | "info";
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
    case "arrow":
      return (
        <svg {...props}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );

    case "calendar":
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="16" rx="3" />
          <path d="M16 3v4M8 3v4M3 10h18" />
          <path d="m9 15 2 2 4-4" />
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

    case "sparkles":
      return (
        <svg {...props}>
          <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
          <path d="m19 14 1 2.5 2 1-2 1-1 2.5-1-2.5-2-1 2-1 1-2.5Z" />
        </svg>
      );

    case "chevron":
      return (
        <svg {...props}>
          <path d="m9 18 6-6-6-6" />
        </svg>
      );

    case "sun":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </svg>
      );

    case "info":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5m0-8h.01" />
        </svg>
      );

    default:
      return null;
  }
}

export default function SelectTimePage() {
  const router = useRouter();

  const [dayIndex, setDayIndex] = useState(0);
  const [time, setTime] = useState<string | null>("17:00");

  const day = days[dayIndex];

  const availableCount = times.filter(
    (item) => !day.booked.includes(item)
  ).length;

  const selectDay = (index: number) => {
    setDayIndex(index);
    setTime(null);
  };

  const selectTime = (item: string) => {
    if (day.booked.includes(item)) return;
    setTime(item);
  };

  const continueBooking = () => {
    if (!time) return;
    router.push("/EnterCode");
  };

  return (
    <div
      dir="rtl"
      className="flex min-h-screen flex-col overflow-x-hidden bg-[#f7f8fc] text-right text-slate-800"
    >
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-[1120px] items-center justify-between gap-4 px-4 sm:h-[76px] sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              aria-label="بازگشت"
              className="group flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-white text-slate-600 transition-all duration-200 hover:-translate-x-1 hover:border-indigo-100 hover:bg-indigo-50 hover:text-indigo-600"
            >
              <Icon name="chevron" className="h-5 w-5" />
            </button>

            <div className="min-w-0">
              <h1 className="truncate text-base font-black text-slate-900 sm:text-lg">
                رزرو نوبت
              </h1>
              <p className="mt-0.5 truncate text-[11px] text-slate-400 sm:text-xs">
                انتخاب روز و ساعت مورد نظر
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-2 rounded-full bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-600 sm:flex">
            <Icon name="calendar" className="h-4 w-4" />
            مرحله اول رزرو
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="relative flex-1 px-4 py-6 sm:px-6 sm:py-9">
        <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-indigo-100/40 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 top-[500px] h-80 w-80 rounded-full bg-teal-100/40 blur-3xl" />

        <div className="relative mx-auto max-w-[1000px]">

          {/* Progress */}
          <div className="mb-7 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-indigo-600">
                  مراحل رزرو
                </p>
                <p className="mt-1 text-sm font-extrabold text-slate-800">
                  انتخاب زمان مناسب
                </p>
              </div>

              <span className="text-xs font-bold tabular-nums text-slate-400">
                {toFa(1)} از {toFa(2)}
              </span>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-1/2 rounded-full bg-gradient-to-l from-indigo-600 to-violet-500" />
              </div>

              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100" />
            </div>

            <div className="mt-2 flex justify-between text-[10px] font-medium text-slate-400">
              <span className="text-indigo-600">انتخاب زمان</span>
              <span>تکمیل اطلاعات و تأیید</span>
            </div>
          </div>

          {/* Intro Banner */}
          <section className="relative mb-8 overflow-hidden rounded-[26px] bg-gradient-to-l from-[#111b39] via-[#203a67] to-[#176d72] px-5 py-7 text-white shadow-xl shadow-slate-200/70 sm:px-8 sm:py-9">
            <div className="pointer-events-none absolute -left-12 -top-20 h-64 w-64 rounded-full border-[30px] border-white/[0.05]" />
            <div className="pointer-events-none absolute bottom-[-90px] right-[35%] h-56 w-56 rounded-full bg-teal-300/10 blur-3xl" />

            <div className="relative flex flex-wrap items-center justify-between gap-5">
              <div className="max-w-[550px]">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-bold text-teal-100 backdrop-blur-sm">
                  <Icon name="sparkles" className="h-3.5 w-3.5" />
                  تجربه‌ای آسان برای رزرو
                </div>

                <h2 className="text-xl font-black leading-relaxed sm:text-2xl">
                  زمان مناسب خودت را انتخاب کن!
                </h2>

                <p className="mt-2 text-xs leading-7 text-slate-200/80 sm:text-sm">
                  روز و ساعت دلخواهت را از میان زمان‌های آزاد انتخاب کن
                  و مراحل رزرو را به‌سادگی ادامه بده.
                </p>
              </div>

              <div className="flex h-[76px] w-[76px] items-center justify-center rounded-[24px] border border-white/15 bg-white/10 text-teal-100 shadow-inner backdrop-blur-md sm:h-[90px] sm:w-[90px]">
                <Icon name="calendar" className="h-10 w-10 sm:h-12 sm:w-12" />
              </div>
            </div>
          </section>

          {/* Day Selection */}
          <section className="mb-8">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon name="calendar" className="h-4 w-4" />
                  </span>

                  <h2 className="text-base font-black text-slate-900 sm:text-lg">
                    انتخاب روز
                  </h2>
                </div>

                <p className="mt-2 text-xs text-slate-400">
                  روز مورد نظر برای رزرو را انتخاب کنید.
                </p>
              </div>

              <span className="rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-slate-500 ring-1 ring-slate-100">
                {toFa(days.length)} روز در دسترس
              </span>
            </div>

            <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-5 sm:gap-3 sm:px-0">
              {days.map((item, index) => {
                const active = index === dayIndex;
                const freeCount = times.filter(
                  (slot) => !item.booked.includes(slot)
                ).length;

                return (
                  <button
                    key={item.date}
                    type="button"
                    onClick={() => selectDay(index)}
                    aria-pressed={active}
                    className={`appointment-card group relative flex min-w-[105px] flex-col items-center overflow-hidden rounded-[22px] border p-4 text-center transition-all duration-300 hover:-translate-y-1 sm:min-w-0 sm:p-4 ${
                      active
                        ? "border-indigo-600 bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-200"
                        : "border-slate-100 bg-white text-slate-800 shadow-sm hover:border-indigo-200 hover:shadow-md"
                    }`}
                  >
                    {active && (
                      <span className="absolute left-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-white">
                        <Icon name="check" className="h-3 w-3" />
                      </span>
                    )}

                    <span
                      className={`text-xs font-bold ${
                        active ? "text-indigo-100" : "text-slate-400"
                      }`}
                    >
                      {item.name}
                    </span>

                    <span className="mt-2 text-3xl font-black leading-none tabular-nums">
                      {toFa(item.date)}
                    </span>

                    <span
                      className={`mt-2 text-xs font-medium ${
                        active ? "text-indigo-100" : "text-slate-400"
                      }`}
                    >
                      {item.month}
                    </span>

                    <span
                      className={`mt-4 w-full rounded-lg px-2 py-1.5 text-[10px] font-bold ${
                        active
                          ? "bg-white/15 text-white"
                          : "bg-emerald-50 text-emerald-600"
                      }`}
                    >
                      {toFa(freeCount)} زمان آزاد
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Time Selection */}
          <section className="mb-8 rounded-[26px] border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                    <Icon name="clock" className="h-4 w-4" />
                  </span>

                  <h2 className="text-base font-black text-slate-900 sm:text-lg">
                    انتخاب ساعت
                  </h2>
                </div>

                <p className="mt-2 text-xs leading-6 text-slate-400">
                  یکی از ساعت‌های آزاد را برای نوبت خود انتخاب کنید.
                </p>
              </div>

              <div className="flex items-center gap-1.5 rounded-xl bg-indigo-50 px-3 py-2 text-[11px] font-bold text-indigo-600">
                <Icon name="sun" className="h-4 w-4" />
                بازه عصر
              </div>
            </div>

            {/* Time Legend */}
            <div className="my-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-slate-100 py-4">
              <div className="flex items-center gap-2 text-[11px] text-slate-500">
                <span className="h-2.5 w-2.5 rounded-full bg-indigo-600" />
                انتخاب شده
              </div>

              <div className="flex items-center gap-2 text-[11px] text-slate-500">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                قابل رزرو
              </div>

              <div className="flex items-center gap-2 text-[11px] text-slate-500">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                رزرو شده
              </div>
            </div>

            {/* Time Slots */}
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
              {times.map((item, index) => {
                const booked = day.booked.includes(item);
                const active = time === item;

                return (
                  <button
                    key={item}
                    type="button"
                    disabled={booked}
                    onClick={() => selectTime(item)}
                    aria-pressed={active}
                    className={`appointment-slot group relative flex h-[58px] items-center justify-center gap-2 rounded-2xl border text-sm font-extrabold tabular-nums transition-all duration-200 sm:h-[62px] ${
                      booked
                        ? "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300"
                        : active
                          ? "border-indigo-600 bg-gradient-to-l from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-200"
                          : "border-slate-200 bg-white text-slate-700 hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-50/50 hover:text-indigo-700 hover:shadow-sm"
                    }`}
                    style={{ animationDelay: `${index * 35}ms` }}
                  >
                    {active && (
                      <Icon name="check" className="h-4 w-4" />
                    )}

                    {toFa(item)}

                    {booked && (
                      <span className="absolute -bottom-1.5 right-1/2 translate-x-1/2 whitespace-nowrap rounded-md bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold text-slate-400">
                        تکمیل
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-start gap-2 rounded-xl bg-slate-50 p-3.5">
              <Icon
                name="info"
                className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500"
              />

              <p className="text-[11px] leading-6 text-slate-500">
                زمان‌هایی که قبلاً رزرو شده‌اند قابل انتخاب نیستند.
                با انتخاب روز دیگر، ساعت مورد نظر را مجدداً انتخاب کنید.
              </p>
            </div>
          </section>

          {/* Selected Appointment */}
          <section className="relative overflow-hidden rounded-[24px] border border-indigo-100 bg-gradient-to-l from-indigo-50 via-white to-violet-50 p-5 sm:p-6">
            <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-violet-100/50 blur-2xl" />

            <div className="relative">
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                  <Icon name="check" className="h-5 w-5" />
                </span>

                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    خلاصه نوبت انتخابی
                  </h3>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    اطلاعات زمان رزرو شما
                  </p>
                </div>
              </div>

              {time ? (
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      تاریخ و ساعت انتخابی
                    </p>

                    <p className="mt-2 text-base font-black text-slate-900 sm:text-lg">
                      {day.name} {toFa(day.date)} {day.month}
                    </p>

                    <div className="mt-2 inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-extrabold text-indigo-600 shadow-sm">
                      <Icon name="clock" className="h-4 w-4" />
                      ساعت {toFa(time)}
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-100">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    زمان انتخاب شده
                  </span>
                </div>
              ) : (
                <div className="mt-5 rounded-xl border border-dashed border-indigo-200 bg-white/70 px-4 py-5 text-center">
                  <p className="text-xs font-medium text-slate-500">
                    هنوز ساعتی انتخاب نکرده‌اید.
                  </p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    برای ادامه، یکی از زمان‌های آزاد را انتخاب کنید.
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>

      {/* Sticky Footer */}
      <footer className="sticky bottom-0 z-20 border-t border-slate-100 bg-white/95 shadow-[0_-8px_30px_rgba(15,23,42,0.04)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1000px] flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="hidden sm:block">
            <p className="text-xs font-bold text-slate-700">
              {time ? "نوبت شما آماده ثبت است" : "انتخاب ساعت الزامی است"}
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              {time
                ? `${day.name} ${toFa(day.date)} ${day.month}، ساعت ${toFa(time)}`
                : "ابتدا یک روز و ساعت آزاد انتخاب کنید."}
            </p>
          </div>

          <button
            onClick={continueBooking}
            type="button"
            disabled={!time}
            className="group flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-indigo-600 to-violet-600 px-6 text-sm font-extrabold text-white shadow-lg shadow-indigo-200/60 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-200 disabled:cursor-not-allowed disabled:from-slate-300 disabled:to-slate-300 disabled:shadow-none disabled:hover:translate-y-0 sm:w-[240px]"
          >
            ادامه و تکمیل رزرو

            <Icon
              name="arrow"
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
            />
          </button>
        </div>
      </footer>

      {/* Animations */}
      <style jsx>{`
        @keyframes card-enter {
          from {
            opacity: 0;
            transform: translateY(14px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .appointment-card {
          animation: card-enter 0.45s ease both;
        }

        .appointment-slot {
          animation: card-enter 0.35s ease both;
        }

        @media (prefers-reduced-motion: reduce) {
          .appointment-card,
          .appointment-slot {
            animation: none;
            transition: none;
          }
        }
      `}</style>
    </div>
  );
}
