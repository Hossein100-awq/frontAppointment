
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const toEn = (value: string) =>
  value
    .replace(/[۰-۹]/g, (digit) =>
      String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
    )
    .replace(/[٠-٩]/g, (digit) =>
      String(digit.charCodeAt(0) - 1632)
    );

const normalizePhone = (value: string) => {
  let digits = toEn(value).replace(/\D/g, "");

  if (digits.startsWith("0098")) {
    digits = `0${digits.slice(4)}`;
  } else if (digits.startsWith("98")) {
    digits = `0${digits.slice(2)}`;
  } else if (digits.startsWith("9") && digits.length === 10) {
    digits = `0${digits}`;
  }

  return digits;
};

const normalizeIdentifier = (value: string) => {
  const identifier = value.trim();

  return identifier.includes("@")
    ? identifier.toLowerCase()
    : normalizePhone(identifier);
};

const isValidIdentifier = (value: string) => {
  const identifier = value.trim();

  if (identifier.includes("@")) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier);
  }

  return /^09\d{9}$/.test(normalizePhone(identifier));
};

const loginSchema = yup.object({
  identifier: yup
    .string()
    .trim()
    .required("شماره موبایل یا ایمیل را وارد کنید")
    .test(
      "valid-identifier",
      "شماره موبایل یا ایمیل معتبر نیست",
      (value) => !value || isValidIdentifier(value)
    ),

  password: yup
    .string()
    .required("رمز عبور را وارد کنید"),

  rememberMe: yup
    .boolean()
    .defined(),
});

type LoginFormValues = yup.InferType<typeof loginSchema>;

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name:
    | "calendar"
    | "user"
    | "phone"
    | "lock"
    | "eye"
    | "eyeOff"
    | "arrow"
    | "shield"
    | "sparkles"
    | "check"
    | "building"
    | "ticket"
    | "mail";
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

    case "user":
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="4" />
          <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
        </svg>
      );

    case "phone":
      return (
        <svg {...props}>
          <path d="M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 3a13 13 0 0 1-6-6l3-2-3-6Z" />
        </svg>
      );

    case "mail":
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );

    case "lock":
      return (
        <svg {...props}>
          <rect x="4" y="10" width="16" height="11" rx="2" />
          <path d="M8 10V7a4 4 0 0 1 8 0v3" />
        </svg>
      );

    case "eye":
      return (
        <svg {...props}>
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );

    case "eyeOff":
      return (
        <svg {...props}>
          <path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" />
          <path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c6.5 0 10 7 10 7a15 15 0 0 1-3.2 4.1M6.2 6.2C3.5 8 2 12 2 12s3.5 7 10 7c1.4 0 2.7-.4 3.8-.9" />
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

    case "sparkles":
      return (
        <svg {...props}>
          <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
          <path d="m19 14 1 2.5 2 1-2 1-1 2.5-1-2.5-2-1 2-1 1-2.5Z" />
        </svg>
      );

    case "check":
      return (
        <svg {...props}>
          <path d="m5 12 4 4L19 6" />
        </svg>
      );

    case "building":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M9 21V9h6v12M7 7h.01M17 7h.01M7 11h.01M17 11h.01" />
        </svg>
      );

    case "ticket":
      return (
        <svg {...props}>
          <path d="M2 9a3 3 0 0 0 0 6v3a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3a3 3 0 0 1 0-6V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v3Z" />
          <path d="M13 5v2m0 4v2m0 4v2" />
        </svg>
      );

    default:
      return null;
  }
}

const inputClass =
  "h-[54px] w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-4 text-sm font-medium text-slate-800 outline-none transition-all duration-200 placeholder:font-normal placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100 sm:h-[58px]";

export default function LoginPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: {
      errors,
      isValid,
      isSubmitting,
    },
  } = useForm<LoginFormValues>({
    resolver: yupResolver(loginSchema),
    mode: "onChange",
    defaultValues: {
      identifier: "",
      password: "",
      rememberMe: true,
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    setServerError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          identifier: normalizeIdentifier(values.identifier),
          password: values.password,
          rememberMe: values.rememberMe,
        }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        setServerError(
          result?.message ||
            "اطلاعات ورود صحیح نیست یا امکان ورود وجود ندارد."
        );
        return;
      }

      const redirectTo =
        typeof result?.redirectTo === "string" &&
        result.redirectTo.startsWith("/") &&
        !result.redirectTo.startsWith("//")
          ? result.redirectTo
          : "/AppointmentDoctor";

      router.replace(redirectTo);
      router.refresh();
    } catch {
      setServerError(
        "ارتباط با سرور برقرار نشد. اتصال اینترنت خود را بررسی کنید."
      );
    }
  };

  return (
    <main
      dir="rtl"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f7f8fc] px-4 py-8 text-right sm:px-6 sm:py-12"
    >
      {/* Background */}
      <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-indigo-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-teal-100/50 blur-3xl" />

      <div className="relative mx-auto w-full max-w-[1080px]">

        {/* Brand Header */}
        <header className="mb-7 flex items-center justify-between">
          <Link
            href="/LandingPage"
            className="group flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-200 transition-transform duration-300 group-hover:rotate-6">
              <Icon name="calendar" className="h-6 w-6" />
            </div>

            <div>
              <p className="text-sm font-black text-slate-900">
                سامانه رزرو آنلاین
              </p>
              <p className="mt-1 text-[10px] text-slate-400">
                مدیریت هوشمند کسب‌وکارها
              </p>
            </div>
          </Link>

          <Link
            href="/Tracking"
            className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 sm:flex"
          >
            <Icon name="ticket" className="h-4 w-4" />
            پیگیری رزرو مشتریان
          </Link>
        </header>

        {/* Login Card */}
        <div className="login-card grid overflow-hidden rounded-[30px] border border-slate-100 bg-white shadow-2xl shadow-slate-200/60 lg:grid-cols-[1fr_0.95fr]">

          {/* Introduction Panel */}
          <section className="relative flex min-h-[300px] flex-col justify-between overflow-hidden bg-gradient-to-br from-[#111b39] via-[#203a67] to-[#176d72] p-6 text-white sm:p-9 lg:min-h-[650px] lg:p-11">
            <div className="pointer-events-none absolute -left-24 -top-20 h-80 w-80 rounded-full border-[45px] border-white/[0.04]" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-indigo-400/10 blur-3xl" />
            <div className="pointer-events-none absolute right-[40%] top-[35%] h-56 w-56 rounded-full bg-teal-300/10 blur-3xl" />

            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-bold text-teal-100 backdrop-blur-md">
                <Icon name="sparkles" className="h-3.5 w-3.5" />
                پنل اختصاصی کسب‌وکار شما
              </div>

              <h1 className="mt-7 max-w-[460px] text-2xl font-black leading-[1.8] sm:text-3xl lg:text-[34px]">
                مدیریت نوبت‌ها،
                <br />
                ساده‌تر از همیشه!
              </h1>

              <p className="mt-4 max-w-[420px] text-xs leading-8 text-slate-200/80 sm:text-sm">
                وارد حساب کاربری خود شوید و تمام رزروها،
                تنظیمات، ساعات کاری و اطلاعات کسب‌وکارتان را
                در یک محیط یکپارچه مدیریت کنید.
              </p>
            </div>

            {/* Dashboard Preview */}
            <div className="relative mt-8 hidden rounded-[24px] border border-white/15 bg-white/[0.08] p-5 shadow-2xl backdrop-blur-md sm:block">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-white">
                    پنل مدیریت کسب‌وکار
                  </p>
                  <p className="mt-1 text-[10px] text-slate-300">
                    همه چیز در یک نگاه
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-teal-200">
                  <Icon name="building" className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <div className="flex items-center gap-2 text-teal-200">
                    <Icon name="calendar" className="h-4 w-4" />
                    <span className="text-[10px]">
                      مدیریت نوبت‌ها
                    </span>
                  </div>
                  <div className="mt-4 h-2 w-3/4 rounded-full bg-white/20" />
                  <div className="mt-2 h-2 w-1/2 rounded-full bg-white/10" />
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <div className="flex items-center gap-2 text-violet-200">
                    <Icon name="building" className="h-4 w-4" />
                    <span className="text-[10px]">
                      اطلاعات کسب‌وکار
                    </span>
                  </div>
                  <div className="mt-4 h-2 w-3/4 rounded-full bg-white/20" />
                  <div className="mt-2 h-2 w-1/2 rounded-full bg-white/10" />
                </div>
              </div>

              <div className="mt-4 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                  <Icon name="check" className="h-4 w-4" />
                </span>

                <div>
                  <p className="text-xs font-bold">
                    مدیریت یکپارچه
                  </p>
                  <p className="mt-1 text-[10px] text-slate-300">
                    اختصاصی برای کسب‌وکار شما
                  </p>
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="relative mt-7 space-y-3">
              {[
                "مدیریت آسان تمام نوبت‌ها",
                "شخصی‌سازی صفحه اختصاصی",
                "کنترل ساعات کاری و رزروها",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-xs font-medium text-slate-200/80"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                    <Icon name="check" className="h-3 w-3" />
                  </span>
                  {item}
                </div>
              ))}
            </div>

            <div className="relative mt-8 border-t border-white/10 pt-5 text-[10px] text-slate-400">
              یک سامانه، مدیریت اختصاصی برای هر کسب‌وکار
            </div>
          </section>

          {/* Login Form */}
          <section className="flex flex-col justify-center p-5 sm:p-9 lg:p-11">
            <div className="mb-7">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                <Icon name="user" className="h-6 w-6" />
              </div>

              <h2 className="text-2xl font-black text-slate-900">
                خوش آمدید!
              </h2>

              <p className="mt-2 text-xs leading-7 text-slate-500 sm:text-sm">
                برای ورود به پنل اختصاصی کسب‌وکارتان،
                اطلاعات حساب کاربری خود را وارد کنید.
              </p>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="space-y-5"
            >
              {/* Mobile or Email */}
              <div>
                <label
                  htmlFor="identifier"
                  className="text-sm font-bold text-slate-800"
                >
                  شماره موبایل یا ایمیل
                </label>

                <div className="relative mt-2.5">
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                    <Icon name="user" className="h-4 w-4" />
                  </span>

                  <input
                    id="identifier"
                    type="text"
                    autoComplete="username"
                    placeholder="شماره موبایل یا ایمیل خود را وارد کنید"
                    {...register("identifier", {
                      onChange: () => setServerError(""),
                    })}
                    aria-invalid={!!errors.identifier}
                    className={`${inputClass} pr-11 ${
                      errors.identifier
                        ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100"
                        : ""
                    }`}
                  />
                </div>

                {errors.identifier && (
                  <p className="mt-2 text-xs font-medium text-rose-600">
                    {errors.identifier.message}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="text-sm font-bold text-slate-800"
                >
                  رمز عبور
                </label>

                <div className="relative mt-2.5">
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                    <Icon name="lock" className="h-4 w-4" />
                  </span>

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="رمز عبور خود را وارد کنید"
                    {...register("password", {
                      onChange: () => setServerError(""),
                    })}
                    aria-invalid={!!errors.password}
                    className={`${inputClass} pl-12 pr-11 ${
                      errors.password
                        ? "border-rose-400 focus:border-rose-500 focus:ring-rose-100"
                        : ""
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword((current) => !current)
                    }
                    aria-label={
                      showPassword
                        ? "مخفی کردن رمز عبور"
                        : "نمایش رمز عبور"
                    }
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-indigo-600"
                  >
                    <Icon
                      name={showPassword ? "eyeOff" : "eye"}
                      className="h-[18px] w-[18px]"
                    />
                  </button>
                </div>

                {errors.password && (
                  <p className="mt-2 text-xs font-medium text-rose-600">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Remember Me */}
              <div className="flex items-center justify-between gap-3">
                <label className="flex cursor-pointer items-center gap-2.5">
                  <input
                    type="checkbox"
                    {...register("rememberMe")}
                    className="h-4 w-4 cursor-pointer rounded accent-indigo-600"
                  />

                  <span className="text-xs font-medium text-slate-600">
                    مرا به خاطر بسپار
                  </span>
                </label>

                <span className="text-[10px] text-slate-400">
                  ورود امن به پنل
                </span>
              </div>

              {/* Server Error */}
              {serverError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-rose-100 bg-rose-50 p-3.5"
                >
                  <Icon
                    name="shield"
                    className="mt-0.5 h-4 w-4 shrink-0 text-rose-500"
                  />

                  <p className="text-xs leading-6 text-rose-700">
                    {serverError}
                  </p>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={!isValid || isSubmitting}
                className="group flex h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-indigo-600 to-violet-600 text-sm font-extrabold text-white shadow-lg shadow-indigo-200/60 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-200 disabled:cursor-not-allowed disabled:from-slate-300 disabled:to-slate-300 disabled:shadow-none disabled:hover:translate-y-0"
              >
                {isSubmitting ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    در حال ورود...
                  </>
                ) : (
                  <>
                    ورود به پنل مدیریت

                    <Icon
                      name="arrow"
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
                    />
                  </>
                )}
              </button>
            </form>

            {/* Security */}
            <div className="mt-6 flex items-start gap-2 rounded-xl bg-slate-50 p-3.5">
              <Icon
                name="shield"
                className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500"
              />

              <p className="text-[10px] leading-6 text-slate-500">
                اطلاعات حساب شما به‌صورت امن بررسی می‌شود و
                دسترسی شما فقط به کسب‌وکارهای مجازتان محدود خواهد بود.
              </p>
            </div>

            {/* Customer Link */}
            <div className="mt-7 border-t border-slate-100 pt-5 text-center">
              <p className="text-xs text-slate-400">
                مشتری هستید و قصد پیگیری رزرو دارید؟
              </p>

              <Link
                href="/Tracking"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-extrabold text-indigo-600 transition hover:text-violet-700"
              >
                پیگیری رزرو
                <Icon name="arrow" className="h-3.5 w-3.5" />
              </Link>
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-6 flex flex-wrap items-center justify-center gap-2 text-center text-[10px] text-slate-400">
          <Icon name="shield" className="h-3.5 w-3.5" />
          سامانه مدیریت و رزرو آنلاین
          <span className="text-slate-300">•</span>
          مدیریت آسان‌تر، تجربه بهتر
        </footer>
      </div>

      <style jsx>{`
        @keyframes login-enter {
          from {
            opacity: 0;
            transform: translateY(16px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .login-card {
          animation: login-enter 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .login-card {
            animation: none;
            transition: none;
          }
        }
      `}</style>
    </main>
  );
}
