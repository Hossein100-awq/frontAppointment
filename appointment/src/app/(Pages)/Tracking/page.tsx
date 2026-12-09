
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const faDigits = "۰۱۲۳۴۵۶۷۸۹";

const toFa = (value: string | number) =>
  String(value).replace(/\d/g, (digit) => faDigits[Number(digit)]);

const toEn = (value: string) =>
  value
    .replace(/[۰-۹]/g, (digit) => String(faDigits.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 1632))
    .replace(/\D/g, "");

const normalizePhone = (value: string) => {
  let digits = toEn(value);

  if (digits.startsWith("0098")) {
    digits = `0${digits.slice(4)}`;
  } else if (digits.startsWith("98")) {
    digits = `0${digits.slice(2)}`;
  }

  return digits.slice(0, 11);
};

const schema = yup.object({
  phone: yup
    .string()
    .transform((value) => normalizePhone(value ?? ""))
    .required("شماره موبایل را وارد کنید")
    .matches(/^09\d{9}$/, "شماره موبایل معتبر نیست"),

  trackingCode: yup
    .string()
    .transform((value) => toEn(value ?? ""))
    .required("کد پیگیری را وارد کنید")
    .matches(/^\d{6}$/, "کد پیگیری باید ۶ رقم باشد"),
});

type FormValues = yup.InferType<typeof schema>;

type Appointment = {
  customer: string;
  service: string;
  provider: string;
  time: string;
  trackingCode: string;
  status: "confirmed" | "cancelled";
};

const fetchAppointment = (
  _phone: string,
  _trackingCode: string
) =>
  new Promise<Appointment | null>((resolve) => {
    setTimeout(() => {
      resolve({
        customer: "مریم احمدی",
        service: "مشاوره و دریافت خدمات",
        provider: "مجموعه خدماتی آریا",
        time: "شنبه ۲ آبان، ساعت ۱۷:۰۰",
        trackingCode: "482917",
        status: "confirmed",
      });
    }, 700);
  });

const inputClass =
  "mt-2.5 h-[54px] w-full rounded-2xl border bg-slate-50/70 px-4 text-sm font-medium text-slate-800 outline-none transition-all duration-200 placeholder:font-normal placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100 sm:h-[58px]";

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name:
    | "arrow"
    | "calendar"
    | "clock"
    | "check"
    | "x"
    | "search"
    | "phone"
    | "ticket"
    | "user"
    | "building"
    | "shield"
    | "info"
    | "refresh"
    | "chevron"
    | "location";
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
          <path d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
      );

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

    case "x":
      return (
        <svg {...props}>
          <path d="m18 6-12 12M6 6l12 12" />
        </svg>
      );

    case "search":
      return (
        <svg {...props}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
      );

    case "phone":
      return (
        <svg {...props}>
          <path d="M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 3a13 13 0 0 1-6-6l3-2-3-6Z" />
        </svg>
      );

    case "ticket":
      return (
        <svg {...props}>
          <path d="M2 9a3 3 0 0 0 0 6v3a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3a3 3 0 0 1 0-6V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v3Z" />
          <path d="M13 5v2m0 4v2m0 4v2" />
        </svg>
      );

    case "user":
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="4" />
          <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
        </svg>
      );

    case "building":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M9 21V9h6v12M7 7h.01M17 7h.01M7 11h.01M17 11h.01" />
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

    case "chevron":
      return (
        <svg {...props}>
          <path d="m9 18 6-6-6-6" />
        </svg>
      );

    case "location":
      return (
        <svg {...props}>
          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );

    default:
      return null;
  }
}

function StatusBadge({
  status,
}: {
  status: "confirmed" | "cancelled";
}) {
  const cancelled = status === "cancelled";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ring-1 ring-inset ${
        cancelled
          ? "bg-rose-50 text-rose-700 ring-rose-100"
          : "bg-emerald-50 text-emerald-700 ring-emerald-100"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          cancelled ? "bg-rose-500" : "bg-emerald-500"
        }`}
      />
      {cancelled ? "لغو شده" : "تأیید شده"}
    </span>
  );
}

function DetailItem({
  icon,
  label,
  value,
}: {
  icon: "user" | "building" | "calendar" | "clock" | "ticket";
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 py-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
        <Icon name={icon} className="h-5 w-5" />
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-slate-400">
          {label}
        </p>

        <p className="mt-1.5 break-words text-sm font-extrabold leading-6 text-slate-800">
          {value}
        </p>
      </div>
    </div>
  );
}

export default function TrackPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [appointment, setAppointment] =
    useState<Appointment | null>(null);
  const [confirmCancel, setConfirmCancel] = useState(false);

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors, touchedFields, isValid },
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      phone: "",
      trackingCode: "",
    },
    mode: "onChange",
  });

  const phoneValue = watch("phone");
  const trackingValue = watch("trackingCode");

  const showPhoneError =
    !!errors.phone &&
    (!!touchedFields.phone || phoneValue.length > 0);

  const showTrackingError =
    !!errors.trackingCode &&
    (!!touchedFields.trackingCode || trackingValue.length > 0);

  const canSubmit = isValid && !loading;

  const onSubmit = async (values: FormValues) => {
    setLoading(true);
    setNotFound(false);
    setAppointment(null);
    setConfirmCancel(false);

    try {
      const result = await fetchAppointment(
        values.phone,
        values.trackingCode
      );

      if (result) {
        setAppointment(result);
      } else {
        setNotFound(true);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setAppointment((current) =>
      current ? { ...current, status: "cancelled" } : current
    );

    setConfirmCancel(false);
  };

  const cancelled = appointment?.status === "cancelled";

  return (
    <div
      dir="rtl"
      className="flex min-h-screen flex-col overflow-x-hidden bg-[#f7f8fc] text-right text-slate-800"
    >
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-[1100px] items-center justify-between gap-4 px-4 sm:h-[76px] sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              aria-label="بازگشت"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-100 text-slate-600 transition-all duration-200 hover:-translate-x-1 hover:border-indigo-100 hover:bg-indigo-50 hover:text-indigo-600"
            >
              <Icon name="chevron" className="h-5 w-5" />
            </button>

            <div>
              <h1 className="text-base font-black text-slate-900 sm:text-lg">
                پیگیری رزرو
              </h1>

              <p className="mt-0.5 text-[11px] text-slate-400">
                بررسی وضعیت و جزئیات نوبت
              </p>
            </div>
          </div>

          <span className="hidden items-center gap-2 rounded-full bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-600 sm:flex">
            <Icon name="shield" className="h-4 w-4" />
            پیگیری آنلاین
          </span>
        </div>
      </header>

      {/* Main */}
      <main className="relative flex-1 px-4 py-6 sm:px-6 sm:py-10">
        <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-indigo-100/40 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 top-[500px] h-80 w-80 rounded-full bg-teal-100/40 blur-3xl" />

        <div className="relative mx-auto max-w-[1000px]">

          {/* Hero */}
          <section className="relative mb-7 overflow-hidden rounded-[26px] bg-gradient-to-l from-[#111b39] via-[#203a67] to-[#176d72] px-5 py-7 text-white shadow-xl shadow-slate-200/70 sm:px-8 sm:py-9">
            <div className="pointer-events-none absolute -left-12 -top-20 h-64 w-64 rounded-full border-[30px] border-white/[0.05]" />

            <div className="pointer-events-none absolute bottom-[-90px] right-[35%] h-56 w-56 rounded-full bg-teal-300/10 blur-3xl" />

            <div className="relative flex flex-wrap items-center justify-between gap-5">
              <div className="max-w-[600px]">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-bold text-teal-100 backdrop-blur-md">
                  <Icon name="ticket" className="h-3.5 w-3.5" />
                  مرکز پیگیری رزروها
                </div>

                <h2 className="text-xl font-black leading-relaxed sm:text-2xl">
                  رزرو خود را به‌راحتی پیگیری کنید!
                </h2>

                <p className="mt-2 text-xs leading-7 text-slate-200/80 sm:text-sm">
                  با وارد کردن شماره موبایل و کد پیگیری، از وضعیت
                  رزرو خود مطلع شوید و جزئیات آن را مشاهده کنید.
                </p>
              </div>

              <div className="flex h-[76px] w-[76px] items-center justify-center rounded-[24px] border border-white/15 bg-white/10 text-teal-100 shadow-inner backdrop-blur-md sm:h-[90px] sm:w-[90px]">
                <Icon name="search" className="h-10 w-10 sm:h-12 sm:w-12" />
              </div>
            </div>
          </section>

          {/* Form and Guide */}
          <div className="grid items-start gap-5 lg:grid-cols-[1.4fr_0.8fr]">

            {/* Search Form */}
            <section className="rounded-[26px] border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Icon name="search" className="h-5 w-5" />
                </span>

                <div>
                  <h2 className="text-base font-black text-slate-900">
                    جست‌وجوی رزرو
                  </h2>

                  <p className="mt-1 text-[11px] text-slate-400">
                    اطلاعات رزرو خود را وارد کنید.
                  </p>
                </div>
              </div>

              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-5"
              >
                {/* Phone */}
                <div>
                  <label
                    htmlFor="phone"
                    className="flex items-center justify-between gap-2 text-sm font-bold text-slate-800"
                  >
                    شماره موبایل

                    <span className="text-[10px] font-medium text-slate-400">
                      شماره ثبت‌شده هنگام رزرو
                    </span>
                  </label>

                  <div className="relative">
                    <Icon
                      name="phone"
                      className="absolute right-4 top-[27px] h-4 w-4 -translate-y-1/2 text-slate-400"
                    />

                    <Controller
                      control={control}
                      name="phone"
                      render={({ field }) => (
                        <input
                          {...field}
                          id="phone"
                          type="tel"
                          inputMode="numeric"
                          autoComplete="tel"
                          dir="ltr"
                          placeholder="0912 000 0000"
                          aria-invalid={showPhoneError}
                          onChange={(event) =>
                            field.onChange(
                              normalizePhone(event.target.value)
                            )
                          }
                          className={`${inputClass} pr-11 text-right ${
                            showPhoneError
                              ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100"
                              : "border-slate-200"
                          }`}
                        />
                      )}
                    />
                  </div>

                  {showPhoneError && (
                    <p className="mt-2 text-xs font-medium text-rose-600">
                      {errors.phone?.message}
                    </p>
                  )}
                </div>

                {/* Tracking Code */}
                <div>
                  <label
                    htmlFor="tracking-code"
                    className="flex items-center justify-between gap-2 text-sm font-bold text-slate-800"
                  >
                    کد پیگیری رزرو

                    <span className="text-[10px] font-medium text-slate-400">
                      کد ۶ رقمی
                    </span>
                  </label>

                  <div className="relative">
                    <Icon
                      name="ticket"
                      className="absolute right-4 top-[27px] h-4 w-4 -translate-y-1/2 text-slate-400"
                    />

                    <Controller
                      control={control}
                      name="trackingCode"
                      render={({ field }) => (
                        <input
                          {...field}
                          id="tracking-code"
                          type="text"
                          inputMode="numeric"
                          autoComplete="off"
                          maxLength={6}
                          dir="ltr"
                          placeholder="۴۸۲۹۱۷"
                          aria-invalid={showTrackingError}
                          onChange={(event) =>
                            field.onChange(
                              toEn(event.target.value).slice(0, 6)
                            )
                          }
                          className={`${inputClass} pr-11 text-right tracking-widest ${
                            showTrackingError
                              ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100"
                              : "border-slate-200"
                          }`}
                        />
                      )}
                    />
                  </div>

                  {showTrackingError && (
                    <p className="mt-2 text-xs font-medium text-rose-600">
                      {errors.trackingCode?.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={!canSubmit}
                  className="group flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-indigo-600 to-violet-600 text-sm font-extrabold text-white shadow-lg shadow-indigo-200/60 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:from-slate-300 disabled:to-slate-300 disabled:shadow-none disabled:hover:translate-y-0"
                >
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      در حال جست‌وجو...
                    </>
                  ) : (
                    <>
                      <Icon name="search" className="h-4 w-4" />
                      نمایش اطلاعات رزرو
                      <Icon
                        name="arrow"
                        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
                      />
                    </>
                  )}
                </button>
              </form>
            </section>

            {/* Help Card */}
            <aside className="space-y-4">
              <section className="rounded-[26px] border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                    <Icon name="info" className="h-5 w-5" />
                  </span>

                  <h3 className="text-sm font-extrabold text-slate-900">
                    راهنمای پیگیری
                  </h3>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-xs font-black text-indigo-600">
                      ۱
                    </span>

                    <p className="text-xs leading-6 text-slate-500">
                      شماره موبایلی را که هنگام ثبت رزرو وارد کرده‌اید
                      بنویسید.
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-xs font-black text-indigo-600">
                      ۲
                    </span>

                    <p className="text-xs leading-6 text-slate-500">
                      کد پیگیری شش‌رقمی خود را وارد کنید.
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-xs font-black text-indigo-600">
                      ۳
                    </span>

                    <p className="text-xs leading-6 text-slate-500">
                      روی دکمه نمایش اطلاعات رزرو بزنید.
                    </p>
                  </div>
                </div>
              </section>

              <section className="rounded-[24px] border border-indigo-100 bg-gradient-to-l from-indigo-50 to-white p-5">
                <div className="flex items-center gap-2">
                  <Icon name="shield" className="h-5 w-5 text-indigo-600" />

                  <h3 className="text-xs font-extrabold text-slate-800">
                    اطلاعات رزرو
                  </h3>
                </div>

                <p className="mt-2 text-[11px] leading-6 text-slate-500">
                  برای حفظ امنیت اطلاعات، شماره موبایل و کد پیگیری
                  خود را در اختیار دیگران قرار ندهید.
                </p>
              </section>
            </aside>
          </div>

          {/* Not Found */}
          {notFound && (
            <section className="result-enter mt-7 rounded-[24px] border border-rose-100 bg-white p-6 text-center shadow-sm sm:p-8">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
                <Icon name="search" className="h-6 w-6" />
              </div>

              <h3 className="mt-4 text-base font-black text-slate-800">
                رزروی پیدا نشد!
              </h3>

              <p className="mx-auto mt-2 max-w-[380px] text-xs leading-6 text-slate-400">
                رزروی با اطلاعات واردشده پیدا نشد. شماره موبایل و کد
                پیگیری را بررسی کرده و دوباره تلاش کنید.
              </p>
            </section>
          )}

          {/* Appointment Result */}
          {appointment && (
            <section className="result-enter mt-7 overflow-hidden rounded-[26px] border border-slate-100 bg-white shadow-sm">

              {/* Result Header */}
              <div className="border-b border-slate-100 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                      <Icon name="ticket" className="h-5 w-5" />
                    </div>

                    <div>
                      <h2 className="text-base font-black text-slate-900">
                        جزئیات رزرو
                      </h2>

                      <p className="mt-1 text-[11px] text-slate-400">
                        اطلاعات رزرو ثبت‌شده
                      </p>
                    </div>
                  </div>

                  <StatusBadge status={appointment.status} />
                </div>
              </div>

              {/* Result Details */}
              <div className="grid gap-x-8 divide-y divide-slate-100 px-5 sm:grid-cols-2 sm:divide-y-0 sm:px-6">
                <div className="sm:border-l sm:border-slate-100 sm:pl-5">
                  <DetailItem
                    icon="user"
                    label="نام رزروکننده"
                    value={appointment.customer}
                  />

                  <div className="border-t border-slate-100">
                    <DetailItem
                      icon="building"
                      label="ارائه‌دهنده خدمات"
                      value={appointment.provider}
                    />
                  </div>
                </div>

                <div>
                  <DetailItem
                    icon="calendar"
                    label="خدمت رزروشده"
                    value={appointment.service}
                  />

                  <div className="border-t border-slate-100">
                    <DetailItem
                      icon="clock"
                      label="تاریخ و ساعت"
                      value={appointment.time}
                    />
                  </div>
                </div>
              </div>

              {/* Tracking Code */}
              <div className="border-t-2 border-dashed border-slate-200 bg-gradient-to-l from-indigo-50/80 via-white to-violet-50/80 px-5 py-5 text-center sm:px-6">
                <p className="text-xs font-bold text-slate-500">
                  کد پیگیری رزرو
                </p>

                <p
                  dir="ltr"
                  className="mt-2 text-3xl font-black tracking-[0.18em] text-slate-900"
                >
                  {toFa(appointment.trackingCode)}
                </p>
              </div>

              {/* Cancellation */}
              {!cancelled && (
                <div className="border-t border-slate-100 p-5 sm:p-6">
                  {confirmCancel ? (
                    <div className="rounded-2xl border border-rose-100 bg-rose-50/70 p-4 sm:p-5">
                      <div className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
                          <Icon name="info" className="h-5 w-5" />
                        </span>

                        <div>
                          <h3 className="text-sm font-extrabold text-rose-800">
                            تأیید لغو رزرو
                          </h3>

                          <p className="mt-1 text-xs leading-6 text-rose-700/80">
                            آیا از لغو این رزرو اطمینان دارید؟
                            پس از تأیید، وضعیت آن به لغوشده تغییر می‌کند.
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                        <button
                          type="button"
                          onClick={handleCancel}
                          className="h-11 rounded-xl bg-rose-600 px-6 text-xs font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-rose-700"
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
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmCancel(true)}
                      className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-rose-100 bg-rose-50 text-xs font-bold text-rose-600 transition-all duration-200 hover:border-rose-200 hover:bg-rose-100"
                    >
                      <Icon name="x" className="h-4 w-4" />
                      درخواست لغو رزرو
                    </button>
                  )}
                </div>
              )}

              {cancelled && (
                <div className="border-t border-rose-100 bg-rose-50/60 p-4">
                  <div className="flex items-start gap-2">
                    <Icon
                      name="info"
                      className="mt-0.5 h-4 w-4 shrink-0 text-rose-500"
                    />

                    <p className="text-xs leading-6 text-rose-700">
                      این رزرو لغو شده است و دیگر در وضعیت رزرو فعال قرار ندارد.
                    </p>
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Bottom Note */}
          <div className="mt-7 flex items-center justify-center gap-2 text-center text-[11px] text-slate-400">
            <Icon name="shield" className="h-3.5 w-3.5 text-indigo-400" />
            پیگیری آسان و مدیریت بهتر رزروها
          </div>
        </div>
      </main>

      {/* Animations */}
      <style jsx>{`
        @keyframes result-enter {
          from {
            opacity: 0;
            transform: translateY(16px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .result-enter {
          animation: result-enter 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .result-enter {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
