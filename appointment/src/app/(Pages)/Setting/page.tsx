
"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Sidebar from "./../../../component/SideBar";

const faDigits = "۰۱۲۳۴۵۶۷۸۹";

const toFa = (value: string | number) =>
  String(value).replace(/\d/g, (digit) => faDigits[Number(digit)]);

const toEnTime = (value: string) =>
  value
    .replace(/[۰-۹]/g, (digit) =>
      String(faDigits.indexOf(digit))
    )
    .replace(/[٠-٩]/g, (digit) =>
      String(digit.charCodeAt(0) - 1632)
    )
    .replace(/[^\d:]/g, "")
    .slice(0, 5);

const formatTime = (value: string) => {
  const digits = value.replace(/\D/g, "");

  if (!digits) return "";

  let hours: number;
  let minutes: number;

  if (digits.length <= 2) {
    hours = Number(digits);
    minutes = 0;
  } else if (digits.length === 3) {
    hours = Number(digits[0]);
    minutes = Number(digits.slice(1));
  } else {
    hours = Number(digits.slice(0, 2));
    minutes = Number(digits.slice(2, 4));
  }

  hours = Math.min(hours, 23);
  minutes = Math.min(minutes, 59);

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
};

const isTime = (value?: string) =>
  !!value && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value);

type DaySchedule = {
  name: string;
  enabled: boolean;
  from: string;
  to: string;
};

type SettingsFormValues = {
  businessName: string;
  phone: string;
  address: string;
  duration: number;
  deadline: number;
  days: DaySchedule[];
};

const initialDays: DaySchedule[] = [
  { name: "شنبه", enabled: true, from: "16:00", to: "21:00" },
  { name: "یکشنبه", enabled: true, from: "16:00", to: "21:00" },
  { name: "دوشنبه", enabled: true, from: "16:00", to: "21:00" },
  { name: "سه‌شنبه", enabled: true, from: "16:00", to: "21:00" },
  { name: "چهارشنبه", enabled: true, from: "09:00", to: "13:00" },
  { name: "پنجشنبه", enabled: false, from: "09:00", to: "13:00" },
  { name: "جمعه", enabled: false, from: "09:00", to: "13:00" },
];

const durations = [15, 20, 30, 45, 60];
const deadlines = [1, 2, 4, 12, 24];

const daySchema: yup.ObjectSchema<DaySchedule> = yup.object({
  name: yup.string().defined(),
  enabled: yup.boolean().defined(),

  from: yup
    .string()
    .defined()
    .test(
      "required-if-enabled",
      "ساعت شروع را وارد کنید",
      function (value) {
        return !this.parent.enabled || Boolean(value?.trim());
      }
    )
    .test(
      "valid-time",
      "ساعت شروع معتبر نیست",
      function (value) {
        return !this.parent.enabled || !value || isTime(value);
      }
    ),

  to: yup
    .string()
    .defined()
    .test(
      "required-if-enabled",
      "ساعت پایان را وارد کنید",
      function (value) {
        return !this.parent.enabled || Boolean(value?.trim());
      }
    )
    .test(
      "valid-time",
      "ساعت پایان معتبر نیست",
      function (value) {
        return !this.parent.enabled || !value || isTime(value);
      }
    )
    .test(
      "after-start",
      "ساعت پایان باید بعد از ساعت شروع باشد",
      function (value) {
        const day = this.parent as DaySchedule;

        return (
          !day.enabled ||
          !isTime(day.from) ||
          !isTime(value) ||
          value > day.from
        );
      }
    ),
});

const settingsSchema: yup.ObjectSchema<SettingsFormValues> =
  yup.object({
    businessName: yup
      .string()
      .trim()
      .required("نام مجموعه یا کسب‌وکار را وارد کنید"),

    phone: yup
      .string()
      .trim()
      .defined()
      .matches(/^[0-9۰-۹٠-٩]+$/, {
        message: "فقط عدد وارد کنید",
        excludeEmptyString: true,
      })
      .test(
        "phone-length",
        "شماره تماس باید بین ۷ تا ۲۰ رقم باشد",
        (value) => !value || (value.length >= 7 && value.length <= 20)
      ),

    address: yup.string().trim().defined(),

    duration: yup
      .number()
      .oneOf(durations, "مدت نوبت معتبر نیست")
      .required("مدت هر نوبت را انتخاب کنید"),

    deadline: yup
      .number()
      .oneOf(deadlines, "مهلت لغو معتبر نیست")
      .required("مهلت لغو را انتخاب کنید"),

    days: yup.array().of(daySchema).required().min(7),
  });

const fieldClass =
  "mt-2.5 h-[50px] w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-4 text-sm font-medium text-slate-800 outline-none transition-all duration-200 placeholder:font-normal placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100";

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name:
    | "building"
    | "phone"
    | "map"
    | "clock"
    | "calendar"
    | "check"
    | "sparkles"
    | "save"
    | "arrow"
    | "shield"
    | "info"
    | "chevron"
    | "timer"
    | "settings"
    | "refresh"
    | "briefcase";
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
    case "building":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M9 21V9h6v12M7 7h.01M17 7h.01M7 11h.01M17 11h.01M7 15h.01M17 15h.01" />
        </svg>
      );

    case "phone":
      return (
        <svg {...props}>
          <path d="M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 3a13 13 0 0 1-6-6l3-2-3-6Z" />
        </svg>
      );

    case "map":
      return (
        <svg {...props}>
          <path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" />
          <path d="M9 3v15m6-12v15" />
        </svg>
      );

    case "clock":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );

    case "calendar":
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="16" rx="3" />
          <path d="M16 3v4M8 3v4M3 10h18" />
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

    case "save":
      return (
        <svg {...props}>
          <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z" />
          <path d="M17 21v-8H7v8M7 3v5h8" />
        </svg>
      );

    case "arrow":
      return (
        <svg {...props}>
          <path d="M5 12h14m-6-6 6 6-6 6" />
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

    case "chevron":
      return (
        <svg {...props}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      );

    case "timer":
      return (
        <svg {...props}>
          <circle cx="12" cy="13" r="8" />
          <path d="M12 9v4l3 2M9 2h6m-3 0v3" />
        </svg>
      );

    case "settings":
      return (
        <svg {...props}>
          <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
          <path d="m19.4 15 .1.1 1.1 1.8-1.9 3.2-2.1-.6a8.6 8.6 0 0 1-1.8 1l-.5 2.1h-3.7l-.5-2.1a8.6 8.6 0 0 1-1.8-1l-2.1.6-1.9-3.2 1.1-1.8a8.8 8.8 0 0 1 0-2l-1.1-1.8 1.9-3.2 2.1.6a8.6 8.6 0 0 1 1.8-1l.5-2.1h3.7l.5 2.1a8.6 8.6 0 0 1 1.8 1l2.1-.6 1.9 3.2-1.1 1.8a8.8 8.8 0 0 1 0 2Z" />
        </svg>
      );

    case "refresh":
      return (
        <svg {...props}>
          <path d="M20 7v5h-5M4 17v-5h5" />
          <path d="M5.6 9a7 7 0 0 1 12-2L20 12M4 12l2.4 5a7 7 0 0 0 12-2" />
        </svg>
      );

    case "briefcase":
      return (
        <svg {...props}>
          <rect x="3" y="7" width="18" height="14" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-11 0v2h4v-2" />
        </svg>
      );

    default:
      return null;
  }
}

function Chevron() {
  return (
    <Icon
      name="chevron"
      className="pointer-events-none absolute left-4 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-slate-400"
    />
  );
}

function SectionHeading({
  icon,
  title,
  description,
}: {
  icon: "building" | "settings" | "calendar" | "clock" | "shield";
  title: string;
  description: string;
}) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
        <Icon name={icon} className="h-5 w-5" />
      </div>

      <div>
        <h2 className="text-base font-black text-slate-900">
          {title}
        </h2>
        <p className="mt-1 text-[11px] leading-5 text-slate-400">
          {description}
        </p>
      </div>
    </div>
  );
}

function FieldError({ children }: { children?: ReactNode }) {
  if (!children) return null;

  return (
    <p className="mt-2 text-xs font-medium text-rose-600">
      {children}
    </p>
  );
}

export default function SettingsPage() {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<SettingsFormValues>({
    resolver: yupResolver(settingsSchema),
    mode: "onChange",
    defaultValues: {
      businessName: "",
      phone: "",
      address: "",
      duration: 30,
      deadline: 2,
      days: initialDays,
    },
  });

  const days = useWatch({
    control,
    name: "days",
  });

  const scheduleDays = days ?? initialDays;

  const enabledDays = useMemo(
    () => scheduleDays.filter((day) => day.enabled).length,
    [scheduleDays]
  );

  const handleSave = async (data: SettingsFormValues) => {
    if (saving) return;

    setSaving(true);
    setSaved(false);

    console.log(data);

    await new Promise((resolve) => setTimeout(resolve, 700));

    setSaving(false);
    setSaved(true);

    setTimeout(() => setSaved(false), 2500);
  };

  const markUnsaved = () => setSaved(false);

  const toggleButtonClass =
    "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-300";

  return (
    <div
      dir="rtl"
      className="flex min-h-screen flex-col bg-[#f7f8fc] text-right text-slate-800 md:flex-row"
    >
      <Sidebar />

      <main className="relative min-w-0 flex-1 overflow-hidden px-4 py-6 sm:px-6 sm:py-8 lg:px-10">
        <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-indigo-100/40 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 top-[500px] h-80 w-80 rounded-full bg-teal-100/40 blur-3xl" />

        <form
          onSubmit={handleSubmit(handleSave)}
          className="relative mx-auto max-w-[1250px]"
        >
          {/* Header */}
          <header className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="hidden h-12 w-12 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow-sm ring-1 ring-slate-100 sm:flex">
                <Icon name="settings" className="h-6 w-6" />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-[30px]">
                    تنظیمات سامانه
                  </h1>

                  <span className="hidden rounded-full bg-indigo-50 px-2.5 py-1 text-[10px] font-bold text-indigo-600 sm:inline-flex">
                    مدیریت کسب‌وکار
                  </span>
                </div>

                <p className="mt-1.5 text-xs leading-6 text-slate-500 sm:text-sm">
                  اطلاعات مجموعه و قوانین رزرو نوبت را مدیریت کنید.
                </p>
              </div>
            </div>

            <button
              type="submit"
              disabled={!isValid || saving}
              className={`group inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 sm:w-auto ${
                saved
                  ? "bg-emerald-600 shadow-emerald-200"
                  : "bg-gradient-to-l from-indigo-600 to-violet-600 shadow-indigo-200 hover:shadow-xl"
              } disabled:cursor-not-allowed disabled:from-slate-300 disabled:to-slate-300 disabled:shadow-none disabled:hover:translate-y-0`}
            >
              {saving ? (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              ) : (
                <Icon
                  name={saved ? "check" : "save"}
                  className="h-4 w-4"
                />
              )}

              {saving
                ? "در حال ذخیره..."
                : saved
                  ? "ذخیره شد"
                  : "ذخیره تغییرات"}
            </button>
          </header>

          {/* Hero */}
          <section className="relative mb-7 overflow-hidden rounded-[26px] bg-gradient-to-l from-[#111b39] via-[#203a67] to-[#176d72] px-5 py-7 text-white shadow-xl shadow-slate-200/70 sm:px-8 sm:py-8">
            <div className="pointer-events-none absolute -left-12 -top-20 h-64 w-64 rounded-full border-[30px] border-white/[0.05]" />
            <div className="pointer-events-none absolute bottom-[-90px] right-[35%] h-56 w-56 rounded-full bg-teal-300/10 blur-3xl" />

            <div className="relative flex flex-wrap items-center justify-between gap-5">
              <div className="max-w-[620px]">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-bold text-teal-100 backdrop-blur-md">
                  <Icon name="sparkles" className="h-3.5 w-3.5" />
                  مرکز مدیریت تنظیمات
                </div>

                <h2 className="text-xl font-black leading-relaxed sm:text-2xl">
                  همه چیز را مطابق نیاز کسب‌وکارت تنظیم کن!
                </h2>

                <p className="mt-2 text-xs leading-7 text-slate-200/80 sm:text-sm">
                  از اطلاعات مجموعه تا زمان‌بندی نوبت‌ها؛ تنظیمات مورد
                  نیازت را در یک محیط ساده و یکپارچه مدیریت کن.
                </p>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-teal-100">
                  <Icon name="calendar" className="h-6 w-6" />
                </div>

                <div>
                  <p className="text-[11px] text-slate-200/70">
                    روزهای فعال هفته
                  </p>
                  <p className="mt-1 text-xl font-black tabular-nums">
                    {toFa(enabledDays)} از {toFa(7)}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Overview Cards */}
          <section className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Icon name="calendar" className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] text-slate-400">
                    روزهای فعال
                  </p>
                  <p className="mt-1 text-lg font-black text-slate-900">
                    {toFa(enabledDays)}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                  <Icon name="timer" className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] text-slate-400">
                    مدت هر نوبت
                  </p>
                  <p className="mt-1 text-lg font-black text-slate-900">
                    {toFa(useWatch({ control, name: "duration" }))} دقیقه
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Icon name="shield" className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] text-slate-400">
                    مهلت لغو رزرو
                  </p>
                  <p className="mt-1 text-lg font-black text-slate-900">
                    {toFa(useWatch({ control, name: "deadline" }))} ساعت
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Settings Grid */}
          <div className="grid items-start gap-5 lg:grid-cols-[1fr_1.05fr] lg:gap-6">

            {/* Right Column */}
            <div className="space-y-5 lg:space-y-6">

              {/* Business Information */}
              <section className="rounded-[26px] border border-slate-100 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-6">
                <SectionHeading
                  icon="building"
                  title="اطلاعات کسب‌وکار"
                  description="مشخصات عمومی و راه‌های ارتباط با مجموعه"
                />

                <div className="space-y-5">

                  {/* Business Name */}
                  <div>
                    <label
                      htmlFor="business-name"
                      className="text-xs font-bold text-slate-800 sm:text-sm"
                    >
                      نام مجموعه یا کسب‌وکار
                    </label>

                    <div className="relative">
                      <Icon
                        name="building"
                        className="absolute right-4 top-[27px] h-4 w-4 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        id="business-name"
                        type="text"
                        placeholder="مثلاً مجموعه خدماتی آریا"
                        {...register("businessName", {
                          onChange: markUnsaved,
                        })}
                        className={`${fieldClass} pr-11 ${
                          errors.businessName
                            ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100"
                            : ""
                        }`}
                      />
                    </div>

                    <FieldError>
                      {errors.businessName?.message}
                    </FieldError>
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="business-phone"
                      className="text-xs font-bold text-slate-800 sm:text-sm"
                    >
                      شماره تماس مجموعه
                    </label>

                    <div className="relative">
                      <Icon
                        name="phone"
                        className="absolute right-4 top-[27px] h-4 w-4 -translate-y-1/2 text-slate-400"
                      />

                      <Controller
                        name="phone"
                        control={control}
                        render={({ field }) => (
                          <input
                            id="business-phone"
                            type="tel"
                            inputMode="numeric"
                            dir="ltr"
                            value={field.value}
                            onChange={(event) => {
                              const numericValue =
                                event.target.value.replace(
                                  /[^0-9۰-۹٠-٩]/g,
                                  ""
                                );

                              field.onChange(numericValue);
                              markUnsaved();
                            }}
                            onBlur={field.onBlur}
                            placeholder="۰۲۱۸۸۷۷۶۶۵۵"
                            className={`${fieldClass} pr-11 text-right ${
                              errors.phone
                                ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100"
                                : ""
                            }`}
                          />
                        )}
                      />
                    </div>

                    <FieldError>
                      {errors.phone?.message}
                    </FieldError>
                  </div>

                  {/* Address */}
                  <div>
                    <label
                      htmlFor="business-address"
                      className="text-xs font-bold text-slate-800 sm:text-sm"
                    >
                      آدرس مجموعه
                    </label>

                    <div className="relative">
                      <Icon
                        name="map"
                        className="absolute right-4 top-[27px] h-4 w-4 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        id="business-address"
                        type="text"
                        placeholder="شهر، خیابان، پلاک و واحد"
                        {...register("address", {
                          onChange: markUnsaved,
                        })}
                        className={`${fieldClass} pr-11`}
                      />
                    </div>

                    <p className="mt-2 text-[10px] text-slate-400">
                      آدرس برای نمایش موقعیت و راهنمایی مراجعه‌کنندگان استفاده می‌شود.
                    </p>
                  </div>
                </div>
              </section>

              {/* Booking Rules */}
              <section className="rounded-[26px] border border-slate-100 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-6">
                <SectionHeading
                  icon="settings"
                  title="قوانین نوبت‌دهی"
                  description="مدت زمان رزرو و شرایط لغو نوبت‌ها"
                />

                <div className="grid gap-5 sm:grid-cols-2">

                  {/* Duration */}
                  <div>
                    <label
                      htmlFor="duration"
                      className="text-xs font-bold text-slate-800 sm:text-sm"
                    >
                      مدت هر نوبت
                    </label>

                    <div className="relative">
                      <select
                        id="duration"
                        {...register("duration", {
                          valueAsNumber: true,
                          onChange: markUnsaved,
                        })}
                        className={`${fieldClass} appearance-none pl-10`}
                      >
                        {durations.map((item) => (
                          <option key={item} value={item}>
                            {toFa(item)} دقیقه
                          </option>
                        ))}
                      </select>

                      <Chevron />
                    </div>

                    <FieldError>
                      {errors.duration?.message}
                    </FieldError>

                    <p className="mt-2 text-[10px] leading-5 text-slate-400">
                      زمان اختصاص داده‌شده به هر رزرو
                    </p>
                  </div>

                  {/* Cancellation Deadline */}
                  <div>
                    <label
                      htmlFor="deadline"
                      className="text-xs font-bold text-slate-800 sm:text-sm"
                    >
                      مهلت لغو رزرو
                    </label>

                    <div className="relative">
                      <select
                        id="deadline"
                        {...register("deadline", {
                          valueAsNumber: true,
                          onChange: markUnsaved,
                        })}
                        className={`${fieldClass} appearance-none pl-10`}
                      >
                        {deadlines.map((item) => (
                          <option key={item} value={item}>
                            {toFa(item)} ساعت قبل
                          </option>
                        ))}
                      </select>

                      <Chevron />
                    </div>

                    <FieldError>
                      {errors.deadline?.message}
                    </FieldError>

                    <p className="mt-2 text-[10px] leading-5 text-slate-400">
                      آخرین زمان مجاز برای لغو رزرو
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-start gap-2 rounded-xl bg-indigo-50/70 p-3.5">
                  <Icon
                    name="info"
                    className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500"
                  />

                  <p className="text-[11px] leading-6 text-slate-500">
                    تغییر این موارد می‌تواند بر نحوه نمایش زمان‌های
                    آزاد و شرایط رزرو تأثیر بگذارد.
                  </p>
                </div>
              </section>
            </div>

            {/* Weekly Schedule */}
            <section className="overflow-hidden rounded-[26px] border border-slate-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md">
              <div className="border-b border-slate-100 p-5 sm:p-6">
                <SectionHeading
                  icon="calendar"
                  title="برنامه کاری هفتگی"
                  description="روزها و ساعت‌های قابل رزرو را مشخص کنید"
                />

                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-indigo-50/70 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span className="text-xs font-bold text-slate-600">
                      روزهای فعال
                    </span>
                  </div>

                  <span className="text-sm font-black text-indigo-600">
                    {toFa(enabledDays)} روز از هفته
                  </span>
                </div>
              </div>

              <div className="p-4 sm:p-6">
                <div className="mb-4 hidden grid-cols-[1fr_auto] items-center gap-3 px-1 text-[10px] font-bold text-slate-400 sm:grid">
                  <span>روز کاری</span>
                  <span>ساعت شروع و پایان</span>
                </div>

                <ul className="space-y-3">
                  {scheduleDays.map((day, index) => (
                    <li
                      key={day.name}
                      className={`schedule-row rounded-2xl border p-3.5 transition-all duration-300 sm:p-4 ${
                        day.enabled
                          ? "border-indigo-100 bg-indigo-50/30"
                          : "border-slate-100 bg-slate-50/70"
                      }`}
                      style={{ animationDelay: `${index * 45}ms` }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        {/* Day Toggle */}
                        <div className="flex items-center gap-3">
                          <Controller
                            name={`days.${index}.enabled`}
                            control={control}
                            render={({ field }) => (
                              <label className="relative flex cursor-pointer items-center">
                                <input
                                  type="checkbox"
                                  checked={field.value}
                                  onChange={(event) => {
                                    field.onChange(event.target.checked);
                                    markUnsaved();
                                  }}
                                  className="peer sr-only"
                                />

                                <span
                                  className={`${toggleButtonClass} ${
                                    field.value
                                      ? "bg-indigo-600"
                                      : "bg-slate-300"
                                  }`}
                                >
                                  <span
                                    className={`absolute h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-300 ${
                                      field.value
                                        ? "translate-x-[-22px]"
                                        : "translate-x-[-4px]"
                                    }`}
                                  />
                                </span>
                              </label>
                            )}
                          />

                          <span
                            className={`text-sm font-extrabold ${
                              day.enabled
                                ? "text-slate-800"
                                : "text-slate-400"
                            }`}
                          >
                            {day.name}
                          </span>
                        </div>

                        <span
                          className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                            day.enabled
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-200/70 text-slate-500"
                          }`}
                        >
                          {day.enabled ? "فعال" : "تعطیل"}
                        </span>
                      </div>

                      {/* Time Inputs */}
                      <div
                        className={`mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100/80 pt-3 transition-opacity duration-200 ${
                          day.enabled ? "" : "opacity-45"
                        }`}
                      >
                        <span className="ml-auto text-[11px] font-medium text-slate-400 sm:hidden">
                          ساعات فعالیت
                        </span>

                        <div className="relative">
                          <Controller
                            name={`days.${index}.from`}
                            control={control}
                            render={({ field, fieldState }) => (
                              <input
                                type="text"
                                inputMode="numeric"
                                dir="ltr"
                                disabled={!day.enabled}
                                value={toFa(field.value)}
                                onChange={(event) => {
                                  field.onChange(
                                    toEnTime(event.target.value)
                                  );
                                  markUnsaved();
                                }}
                                onBlur={() => {
                                  field.onChange(formatTime(field.value));
                                  field.onBlur();
                                }}
                                aria-label={`ساعت شروع ${day.name}`}
                                aria-invalid={fieldState.invalid}
                                title={fieldState.error?.message}
                                placeholder="09:00"
                                className={`h-10 w-[88px] rounded-xl border bg-white text-center text-xs font-bold tabular-nums text-slate-800 outline-none transition focus:ring-4 sm:w-[94px] ${
                                  fieldState.invalid
                                    ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100"
                                    : "border-slate-200 focus:border-indigo-400 focus:ring-indigo-100"
                                } disabled:cursor-not-allowed disabled:bg-slate-100`}
                              />
                            )}
                          />
                        </div>

                        <span className="text-xs font-bold text-slate-400">
                          تا
                        </span>

                        <div className="relative">
                          <Controller
                            name={`days.${index}.to`}
                            control={control}
                            render={({ field, fieldState }) => (
                              <input
                                type="text"
                                inputMode="numeric"
                                dir="ltr"
                                disabled={!day.enabled}
                                value={toFa(field.value)}
                                onChange={(event) => {
                                  field.onChange(
                                    toEnTime(event.target.value)
                                  );
                                  markUnsaved();
                                }}
                                onBlur={() => {
                                  field.onChange(formatTime(field.value));
                                  field.onBlur();
                                }}
                                aria-label={`ساعت پایان ${day.name}`}
                                aria-invalid={fieldState.invalid}
                                title={fieldState.error?.message}
                                placeholder="21:00"
                                className={`h-10 w-[88px] rounded-xl border bg-white text-center text-xs font-bold tabular-nums text-slate-800 outline-none transition focus:ring-4 sm:w-[94px] ${
                                  fieldState.invalid
                                    ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100"
                                    : "border-slate-200 focus:border-indigo-400 focus:ring-indigo-100"
                                } disabled:cursor-not-allowed disabled:bg-slate-100`}
                              />
                            )}
                          />
                        </div>
                      </div>

                      {/* Time Errors */}
                      {(errors.days?.[index]?.from?.message ||
                        errors.days?.[index]?.to?.message) && (
                        <p className="mt-3 text-[10px] leading-5 text-rose-600">
                          {errors.days[index]?.from?.message ||
                            errors.days[index]?.to?.message}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>

                {errors.days && (
                  <div className="mt-5 flex items-start gap-2 rounded-xl border border-rose-100 bg-rose-50 p-3">
                    <Icon
                      name="info"
                      className="mt-0.5 h-4 w-4 shrink-0 text-rose-500"
                    />

                    <p className="text-[11px] leading-6 text-rose-600">
                      لطفاً ساعت شروع و پایان روزهای فعال را بررسی کنید.
                      ساعت پایان باید بعد از ساعت شروع باشد.
                    </p>
                  </div>
                )}
              </div>

              <div className="border-t border-slate-100 bg-slate-50/60 px-5 py-4 sm:px-6">
                <div className="flex items-start gap-2">
                  <Icon
                    name="shield"
                    className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500"
                  />

                  <p className="text-[10px] leading-6 text-slate-400">
                    روزهای غیرفعال در برنامه رزرو نمایش داده نمی‌شوند.
                    برای فعال شدن مجدد آن‌ها، کلید کنار نام روز را روشن کنید.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Bottom Save */}
          <div className="mt-7 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:flex-row sm:px-6">
            <div className="flex items-center gap-2">
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                  saved
                    ? "bg-emerald-50 text-emerald-600"
                    : "bg-indigo-50 text-indigo-600"
                }`}
              >
                <Icon
                  name={saved ? "check" : "info"}
                  className="h-4 w-4"
                />
              </span>

              <div>
                <p className="text-xs font-extrabold text-slate-700">
                  {saved
                    ? "تغییرات ذخیره شد"
                    : "تنظیمات خود را بررسی کنید"}
                </p>

                <p className="mt-1 text-[10px] text-slate-400">
                  {saved
                    ? "اطلاعات فرم با موفقیت پردازش شد."
                    : "پس از اتمام و بررسی اطلاعات، تغییرات را ذخیره کنید."}
                </p>
              </div>
            </div>

            <button
              type="submit"
              disabled={!isValid || saving}
              className="group flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-indigo-600 to-violet-600 px-6 text-xs font-bold text-white shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:from-slate-300 disabled:to-slate-300 disabled:shadow-none disabled:hover:translate-y-0 sm:w-auto"
            >
              <Icon name={saving ? "refresh" : "save"} className="h-4 w-4" />
              {saving ? "در حال ذخیره..." : "ذخیره تنظیمات"}
              {!saving && (
                <Icon
                  name="arrow"
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                />
              )}
            </button>
          </div>

          {/* Bottom Note */}
          <div className="mt-5 flex items-center justify-center gap-2 text-[11px] text-slate-400">
            <Icon name="sparkles" className="h-3.5 w-3.5 text-indigo-400" />
            مدیریت ساده‌تر، برنامه‌ریزی دقیق‌تر
          </div>
        </form>
      </main>

      <style jsx>{`
        @keyframes schedule-enter {
          from {
            opacity: 0;
            transform: translateY(10px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .schedule-row {
          animation: schedule-enter 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .schedule-row {
            animation: none;
            transition: none;
          }
        }
      `}</style>
    </div>
  );
}
