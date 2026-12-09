
"use client";

import { useState } from "react";
import Link from "next/link";

const faDigits = "۰۱۲۳۴۵۶۷۸۹";

const toFa = (value: string | number) =>
  String(value).replace(/\d/g, (digit) => faDigits[Number(digit)]);

const booking = {
  service: "خدمت رزرو شده",
  provider: "مجموعه ارائه خدمات",
  time: "شنبه ۲ آبان، ساعت ۱۷:۰۰",
  address: "آدرس محل ارائه خدمت",
  trackingCode: "482917",
};

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name:
    | "check"
    | "x"
    | "calendar"
    | "clock"
    | "map"
    | "user"
    | "ticket"
    | "copy"
    | "home"
    | "arrow"
    | "sparkles"
    | "shield"
    | "info"
    | "refresh";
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
    case "check":
      return (
        <svg {...props}>
          <path d="m5 12 4 4L19 6" />
        </svg>
      );

    case "x":
      return (
        <svg {...props}>
          <path d="m18 6-12 12M6 6l12 12" />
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

    case "map":
      return (
        <svg {...props}>
          <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" />
          <path d="M9 3v15m6-12v15" />
        </svg>
      );

    case "user":
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="4" />
          <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
        </svg>
      );

    case "ticket":
      return (
        <svg {...props}>
          <path d="M2 9a3 3 0 0 0 0 6v3a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3a3 3 0 0 1 0-6V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v3Z" />
          <path d="M13 5v2m0 4v2m0 4v2" />
        </svg>
      );

    case "copy":
      return (
        <svg {...props}>
          <rect x="8" y="8" width="13" height="13" rx="2" />
          <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
        </svg>
      );

    case "home":
      return (
        <svg {...props}>
          <path d="m3 10 9-7 9 7" />
          <path d="M5 9v12h14V9M9 21v-7h6v7" />
        </svg>
      );

    case "arrow":
      return (
        <svg {...props}>
          <path d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
      );

    case "sparkles":
      return (
        <svg {...props}>
          <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
          <path d="m19 14 1 2.5 2 1-2 1-1 2.5-1-2.5-2-1 2-1 1-2.5Z" />
        </svg>
      );

    case "shield":
      return (
        <svg {...props}>
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );

    case "info":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5m0-8h.01" />
        </svg>
      );

    case "refresh":
      return (
        <svg {...props}>
          <path d="M20 7v5h-5M4 17v-5h5" />
          <path d="M5.6 9a7 7 0 0 1 12-2L20 12M4 12l2.4 5a7 7 0 0 0 12-2" />
        </svg>
      );

    default:
      return null;
  }
}

function DetailItem({
  icon,
  label,
  value,
}: {
  icon: "calendar" | "clock" | "map" | "user";
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 py-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
        <Icon name={icon} className="h-5 w-5" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-slate-400">{label}</p>
        <p className="mt-1.5 break-words text-sm font-extrabold leading-6 text-slate-800">
          {value}
        </p>
      </div>
    </div>
  );
}

export default function BookingSuccessPage() {
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [cancelled, setCancelled] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCancel = () => {
    setCancelled(true);
    setConfirmCancel(false);
  };

  const copyTrackingCode = async () => {
    try {
      await navigator.clipboard.writeText(booking.trackingCode);
      setCopied(true);

      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      dir="rtl"
      className="flex min-h-screen flex-col overflow-x-hidden bg-[#f7f8fc] text-right text-slate-800"
    >
      <main className="relative flex-1 px-4 py-8 sm:px-6 sm:py-12">
        <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-indigo-100/40 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 top-[500px] h-80 w-80 rounded-full bg-teal-100/40 blur-3xl" />

        <div className="relative mx-auto max-w-[750px]">

          {/* Result Header */}
          <section className="mb-8 flex flex-col items-center text-center">
            <div className="relative mb-6">
              <div
                className={`absolute inset-[-13px] rounded-full opacity-50 blur-xl ${
                  cancelled ? "bg-rose-200" : "bg-emerald-200"
                }`}
              />

              <div
                className={`result-icon relative flex h-24 w-24 items-center justify-center rounded-[30px] shadow-lg sm:h-28 sm:w-28 ${
                  cancelled
                    ? "bg-gradient-to-br from-rose-500 to-red-600 shadow-rose-200"
                    : "bg-gradient-to-br from-emerald-400 to-teal-600 shadow-emerald-200"
                }`}
              >
                {cancelled ? (
                  <Icon
                    name="x"
                    className="h-12 w-12 text-white sm:h-14 sm:w-14"
                  />
                ) : (
                  <Icon
                    name="check"
                    className="h-12 w-12 text-white sm:h-14 sm:w-14"
                  />
                )}
              </div>

              {!cancelled && (
                <>
                  <span className="success-particle absolute -right-5 top-1 h-3 w-3 rounded-full bg-indigo-400" />
                  <span className="success-particle absolute -left-5 bottom-4 h-2.5 w-2.5 rounded-full bg-amber-400 [animation-delay:200ms]" />
                  <span className="success-particle absolute -right-3 bottom-0 h-2 w-2 rounded-full bg-emerald-400 [animation-delay:400ms]" />
                </>
              )}
            </div>

            <div
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-bold ${
                cancelled
                  ? "bg-rose-50 text-rose-600"
                  : "bg-emerald-50 text-emerald-700"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  cancelled ? "bg-rose-500" : "bg-emerald-500"
                }`}
              />
              {cancelled ? "وضعیت رزرو: لغو شده" : "وضعیت رزرو: تأیید شده"}
            </div>

            <h1 className="mt-4 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
              {cancelled
                ? "رزرو شما لغو شد!"
                : "رزرو شما با موفقیت ثبت شد!"}
            </h1>

            <p className="mt-3 max-w-[430px] text-sm leading-7 text-slate-500">
              {cancelled
                ? "درخواست لغو رزرو شما ثبت شده است. در صورت نیاز می‌توانید رزرو جدیدی انجام دهید."
                : "همه چیز آماده است! اطلاعات رزرو شما ثبت شده و کد پیگیری در اختیارتان قرار گرفته است."}
            </p>
          </section>

          {/* Booking Ticket */}
          <section className="ticket-enter relative overflow-hidden rounded-[28px] border border-slate-100 bg-white shadow-xl shadow-slate-200/50">

            {/* Ticket Header */}
            <div
              className={`relative overflow-hidden px-5 py-6 text-white sm:px-7 sm:py-7 ${
                cancelled
                  ? "bg-gradient-to-l from-[#401d35] via-[#76334a] to-[#a53e4e]"
                  : "bg-gradient-to-l from-[#111b39] via-[#203a67] to-[#176d72]"
              }`}
            >
              <div className="pointer-events-none absolute -left-10 -top-20 h-60 w-60 rounded-full border-[30px] border-white/[0.05]" />
              <div className="pointer-events-none absolute bottom-[-80px] right-[35%] h-48 w-48 rounded-full bg-white/[0.06] blur-2xl" />

              <div className="relative flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold text-white/80">
                    <Icon name="ticket" className="h-3.5 w-3.5" />
                    رسید رزرو
                  </div>

                  <h2 className="text-lg font-black sm:text-xl">
                    {booking.service}
                  </h2>

                  <p className="mt-2 text-xs text-white/65">
                    {booking.provider}
                  </p>
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white backdrop-blur-md">
                  <Icon name="calendar" className="h-7 w-7" />
                </div>
              </div>
            </div>

            {/* Ticket Details */}
            <div className="px-5 py-3 sm:px-7">
              <div className="grid gap-x-8 divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0">
                <div className="sm:border-l sm:border-slate-100 sm:pl-5">
                  <DetailItem
                    icon="calendar"
                    label="تاریخ رزرو"
                    value={booking.time.split("،")[0]}
                  />

                  <div className="border-t border-slate-100">
                    <DetailItem
                      icon="map"
                      label="موقعیت"
                      value={booking.address}
                    />
                  </div>
                </div>

                <div>
                  <DetailItem
                    icon="clock"
                    label="ساعت رزرو"
                    value={booking.time.split("،").slice(1).join("،").trim()}
                  />

                  <div className="border-t border-slate-100">
                    <DetailItem
                      icon="user"
                      label="ارائه‌دهنده خدمات"
                      value={booking.provider}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Ticket Divider */}
            <div className="relative flex items-center">
              <div className="absolute -right-3 h-6 w-6 rounded-full bg-[#f7f8fc]" />
              <div className="mx-5 h-px flex-1 border-t-2 border-dashed border-slate-200 sm:mx-7" />
              <div className="absolute -left-3 h-6 w-6 rounded-full bg-[#f7f8fc]" />
            </div>

            {/* Tracking Code */}
            <div className="relative overflow-hidden bg-gradient-to-l from-indigo-50/80 via-white to-violet-50/80 px-5 py-6 text-center sm:px-7 sm:py-7">
              <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-indigo-100/50 blur-3xl" />

              <div className="relative">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                  <Icon name="shield" className="h-5 w-5" />
                </div>

                <p className="mt-3 text-xs font-bold text-slate-500">
                  کد پیگیری رزرو شما
                </p>

                <p
                  dir="ltr"
                  className="mt-3 text-4xl font-black tracking-[0.18em] text-slate-900 sm:text-5xl"
                >
                  {toFa(booking.trackingCode)}
                </p>

                <button
                  type="button"
                  onClick={copyTrackingCode}
                  disabled={cancelled}
                  className={`mt-4 inline-flex items-center gap-2 rounded-xl border border-indigo-100 bg-white px-4 py-2.5 text-xs font-bold text-indigo-600 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 ${
                    copied ? "border-emerald-200 text-emerald-700" : ""
                  }`}
                >
                  {copied ? (
                    <>
                      <Icon name="check" className="h-4 w-4" />
                      کد کپی شد
                    </>
                  ) : (
                    <>
                      <Icon name="copy" className="h-4 w-4" />
                      کپی کد پیگیری
                    </>
                  )}
                </button>

                <p className="mt-4 text-[10px] leading-6 text-slate-400">
                  {cancelled
                    ? "این رزرو لغو شده است."
                    : "کد پیگیری را برای مراجعات بعدی نزد خود نگه دارید."}
                </p>
              </div>
            </div>
          </section>

          {/* Cancel Confirmation */}
          {confirmCancel && !cancelled && (
            <section className="cancel-enter mt-6 overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-sm">
              <div className="flex items-start gap-3 bg-rose-50/70 p-4 sm:p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
                  <Icon name="info" className="h-5 w-5" />
                </span>

                <div>
                  <h3 className="text-sm font-extrabold text-rose-800">
                    لغو رزرو
                  </h3>

                  <p className="mt-1 text-xs leading-6 text-rose-700/80">
                    آیا از لغو این رزرو اطمینان دارید؟ پس از تأیید،
                    وضعیت رزرو به لغو شده تغییر می‌کند.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2 p-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="h-11 rounded-xl bg-rose-600 px-6 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-rose-700"
                >
                  بله، رزرو لغو شود
                </button>

                <button
                  type="button"
                  onClick={() => setConfirmCancel(false)}
                  className="h-11 rounded-xl border border-slate-200 bg-white px-6 text-xs font-bold text-slate-600 transition hover:bg-slate-50"
                >
                  انصراف
                </button>
              </div>
            </section>
          )}

          {/* Cancellation Message */}
          {cancelled && (
            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-rose-100 bg-rose-50/70 p-4">
              <Icon
                name="info"
                className="mt-0.5 h-5 w-5 shrink-0 text-rose-500"
              />

              <p className="text-xs leading-6 text-rose-700">
                این رزرو در وضعیت لغوشده قرار دارد. برای دریافت
                خدمات، باید یک رزرو جدید ثبت کنید.
              </p>
            </div>
          )}

          {/* Actions */}
          <section className="mt-6 grid gap-3 sm:grid-cols-2">
            {!cancelled && !confirmCancel && (
              <button
                type="button"
                onClick={() => setConfirmCancel(true)}
                className="flex h-[52px] items-center justify-center gap-2 rounded-2xl border border-rose-100 bg-white text-sm font-bold text-rose-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-rose-200 hover:bg-rose-50"
              >
                <Icon name="x" className="h-4 w-4" />
                لغو رزرو
              </button>
            )}

            <Link
              href="/LandingPage"
              className={`group flex h-[52px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-indigo-600 to-violet-600 text-sm font-bold text-white shadow-lg shadow-indigo-200/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl ${
                cancelled || confirmCancel ? "sm:col-span-2" : ""
              }`}
            >
              <Icon name="home" className="h-4 w-4" />
              بازگشت به صفحه اصلی
              <Icon
                name="arrow"
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
              />
            </Link>
          </section>

          {/* Support Note */}
          <div className="mt-7 flex items-center justify-center gap-2 text-center text-[11px] text-slate-400">
            <Icon name="sparkles" className="h-3.5 w-3.5 text-indigo-400" />
            از انتخاب شما سپاسگزاریم
          </div>
        </div>
      </main>

      {/* Animations */}
      <style jsx>{`
        @keyframes result-enter {
          0% {
            opacity: 0;
            transform: scale(0.7);
          }

          70% {
            transform: scale(1.08);
          }

          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes ticket-enter {
          from {
            opacity: 0;
            transform: translateY(22px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes particle {
          0%,
          100% {
            opacity: 0.4;
            transform: translateY(0) scale(0.8);
          }

          50% {
            opacity: 1;
            transform: translateY(-9px) scale(1.2);
          }
        }

        .result-icon {
          animation: result-enter 0.65s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }

        .ticket-enter {
          animation: ticket-enter 0.6s 0.15s ease both;
        }

        .success-particle {
          animation: particle 2s ease-in-out infinite;
        }

        .cancel-enter {
          animation: ticket-enter 0.3s ease both;
        }

        @media (prefers-reduced-motion: reduce) {
          .result-icon,
          .ticket-enter,
          .success-particle,
          .cancel-enter {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
