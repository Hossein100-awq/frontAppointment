
"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { useRouter } from "next/navigation";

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

const isValidNationalCode = (code: string) => {
  if (!/^\d{10}$/.test(code)) return false;
  if (/^(\d)\1{9}$/.test(code)) return false;

  const sum = code
    .slice(0, 9)
    .split("")
    .reduce(
      (acc, digit, index) => acc + Number(digit) * (10 - index),
      0
    );

  const remainder = sum % 11;
  const check = Number(code[9]);

  return remainder < 2
    ? check === remainder
    : check === 11 - remainder;
};

const summary = "شنبه ۲ آبان، ساعت ۱۷:۰۰";

const CODE_LENGTH = 4;
const RESEND_SECONDS = 45;

const inputClass =
  "mt-2.5 h-[54px] w-full rounded-2xl border bg-slate-50/70 px-4 text-sm font-medium text-slate-800 outline-none transition-all duration-200 placeholder:font-normal placeholder:text-slate-400 hover:border-slate-300 focus:bg-white focus:ring-4 sm:h-[58px]";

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
    | "user"
    | "phone"
    | "id"
    | "shield"
    | "message"
    | "chevron"
    | "info"
    | "lock"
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

    case "id":
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="3" />
          <circle cx="9" cy="11" r="2" />
          <path d="M6 16a3 3 0 0 1 6 0m3-5h3m-3 3h3" />
        </svg>
      );

    case "shield":
      return (
        <svg {...props}>
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );

    case "message":
      return (
        <svg {...props}>
          <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
        </svg>
      );

    case "chevron":
      return (
        <svg {...props}>
          <path d="m9 18 6-6-6-6" />
        </svg>
      );

    case "info":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5m0-8h.01" />
        </svg>
      );

    case "lock":
      return (
        <svg {...props}>
          <rect x="4" y="10" width="16" height="11" rx="2" />
          <path d="M8 10V7a4 4 0 0 1 8 0v3" />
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

function FieldLabel({
  htmlFor,
  children,
  optional = false,
}: {
  htmlFor: string;
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="flex items-center justify-between gap-2 text-sm font-bold text-slate-800"
    >
      <span>{children}</span>

      {optional && (
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-400">
          اختیاری
        </span>
      )}
    </label>
  );
}

export default function DetailsPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [nationalCode, setNationalCode] = useState("");
  const [nationalCodeTouched, setNationalCodeTouched] = useState(false);

  const [code, setCode] = useState<string[]>(
    Array(CODE_LENGTH).fill("")
  );

  const [seconds, setSeconds] = useState(0);

  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const phoneValid = /^09\d{9}$/.test(phone);
  const nationalCodeValid = isValidNationalCode(nationalCode);

  const nationalCodeError =
    nationalCodeTouched &&
    nationalCode.length > 0 &&
    !nationalCodeValid;

  const infoValid =
    name.trim().length > 1 &&
    phoneValid &&
    (nationalCode.length === 0 || nationalCodeValid);

  const codeComplete = code.every(Boolean);

  useEffect(() => {
    if (infoValid) {
      setSeconds(RESEND_SECONDS);
      setCode(Array(CODE_LENGTH).fill(""));

      const focusTimer = window.setTimeout(() => {
        inputs.current[0]?.focus();
      }, 250);

      return () => window.clearTimeout(focusTimer);
    }

    setSeconds(0);
    setCode(Array(CODE_LENGTH).fill(""));
  }, [infoValid]);

  useEffect(() => {
    if (seconds <= 0) return;

    const timer = window.setTimeout(
      () => setSeconds((current) => current - 1),
      1000
    );

    return () => window.clearTimeout(timer);
  }, [seconds]);

  const formattedTimer = `${toFa(0)}:${toFa(
    String(seconds).padStart(2, "0")
  )}`;

  const handleCodeChange = (index: number, raw: string) => {
    const digits = toEn(raw);
    const next = [...code];

    if (!digits) {
      next[index] = "";
      setCode(next);
      return;
    }

    let cursor = index;

    for (const digit of digits) {
      if (cursor >= CODE_LENGTH) break;

      next[cursor] = digit;
      cursor += 1;
    }

    setCode(next);

    if (cursor < CODE_LENGTH) {
      inputs.current[cursor]?.focus();
    } else {
      inputs.current[CODE_LENGTH - 1]?.blur();
    }
  };

  const handleKeyDown = (
    index: number,
    event: KeyboardEvent<HTMLInputElement>
  ) => {
    if (
      event.key === "Backspace" &&
      !code[index] &&
      index > 0
    ) {
      inputs.current[index - 1]?.focus();
    }

    if (
      event.key === "ArrowRight" &&
      index < CODE_LENGTH - 1
    ) {
      inputs.current[index + 1]?.focus();
    }

    if (event.key === "ArrowLeft" && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const resend = () => {
    setCode(Array(CODE_LENGTH).fill(""));
    setSeconds(RESEND_SECONDS);
    inputs.current[0]?.focus();
  };

  return (
    <div
      dir="rtl"
      className="flex min-h-screen flex-col overflow-x-hidden bg-[#f7f8fc] text-right text-slate-800"
    >
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-[1050px] items-center justify-between gap-4 px-4 sm:h-[76px] sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              aria-label="بازگشت"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-white text-slate-600 transition-all duration-200 hover:-translate-x-1 hover:border-indigo-100 hover:bg-indigo-50 hover:text-indigo-600"
            >
              <Icon name="chevron" className="h-5 w-5" />
            </button>

            <div className="min-w-0">
              <h1 className="truncate text-base font-black text-slate-900 sm:text-lg">
                تکمیل اطلاعات رزرو
              </h1>

              <p className="mt-1 truncate text-[11px] text-slate-400 sm:text-xs">
                مشخصات تماس و تأیید شماره همراه
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-2 rounded-full bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-600 sm:flex">
            <Icon name="shield" className="h-4 w-4" />
            مرحله نهایی رزرو
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="relative flex-1 px-4 py-6 sm:px-6 sm:py-9">
        <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-indigo-100/40 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 top-[500px] h-80 w-80 rounded-full bg-teal-100/40 blur-3xl" />

        <div className="relative mx-auto max-w-[950px]">

          {/* Progress */}
          <section className="mb-7 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-indigo-600">
                  مراحل رزرو
                </p>

                <p className="mt-1 text-sm font-extrabold text-slate-800">
                  تکمیل اطلاعات و تأیید
                </p>
              </div>

              <span className="text-xs font-bold text-slate-400">
                {toFa(2)} از {toFa(2)}
              </span>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-full rounded-full bg-gradient-to-l from-indigo-600 to-violet-500" />
              </div>

              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-full rounded-full bg-gradient-to-l from-indigo-600 to-violet-500" />
              </div>
            </div>

            <div className="mt-2 flex justify-between text-[10px] font-medium">
              <span className="text-indigo-600">انتخاب زمان</span>
              <span className="text-indigo-600">تکمیل اطلاعات</span>
            </div>
          </section>

          {/* Intro Banner */}
          <section className="relative mb-7 overflow-hidden rounded-[26px] bg-gradient-to-l from-[#111b39] via-[#203a67] to-[#176d72] px-5 py-7 text-white shadow-xl shadow-slate-200/70 sm:px-8 sm:py-9">
            <div className="pointer-events-none absolute -left-12 -top-20 h-64 w-64 rounded-full border-[30px] border-white/[0.05]" />

            <div className="pointer-events-none absolute bottom-[-90px] right-[35%] h-56 w-56 rounded-full bg-teal-300/10 blur-3xl" />

            <div className="relative flex flex-wrap items-center justify-between gap-5">
              <div className="max-w-[570px]">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-bold text-teal-100 backdrop-blur-sm">
                  <Icon name="sparkles" className="h-3.5 w-3.5" />
                  فقط یک قدم تا تکمیل رزرو
                </div>

                <h2 className="text-xl font-black leading-relaxed sm:text-2xl">
                  اطلاعاتت را وارد کن و رزروت را نهایی کن!
                </h2>

                <p className="mt-2 text-xs leading-7 text-slate-200/80 sm:text-sm">
                  برای ثبت رزرو، اطلاعات تماس خود را وارد کنید.
                  با چند مرحله ساده، فرایند رزرو شما تکمیل می‌شود.
                </p>
              </div>

              <div className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-[24px] border border-white/15 bg-white/10 text-teal-100 shadow-inner backdrop-blur-md sm:h-[90px] sm:w-[90px]">
                <Icon name="shield" className="h-10 w-10 sm:h-12 sm:w-12" />
              </div>
            </div>
          </section>

          {/* Booking Summary */}
          <section className="relative mb-7 overflow-hidden rounded-[24px] border border-indigo-100 bg-gradient-to-l from-indigo-50 via-white to-violet-50 p-5 sm:p-6">
            <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-violet-100/50 blur-2xl" />

            <div className="relative flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                    <Icon name="calendar" className="h-5 w-5" />
                  </span>

                  <div>
                    <h2 className="text-sm font-extrabold text-slate-900">
                      خلاصه رزرو شما
                    </h2>

                    <p className="mt-0.5 text-[11px] text-slate-400">
                      زمان انتخاب‌شده برای رزرو
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-base font-black text-slate-900 sm:text-lg">
                  {summary}
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-[11px] font-bold text-emerald-700 ring-1 ring-emerald-100">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                زمان انتخاب شده
              </div>
            </div>
          </section>

          {/* Personal Information */}
          <section className="mb-7 rounded-[26px] border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Icon name="user" className="h-5 w-5" />
              </span>

              <div>
                <h2 className="text-base font-black text-slate-900">
                  اطلاعات فردی و تماس
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  اطلاعات مورد نیاز برای ثبت رزرو را وارد کنید.
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">

              {/* Name */}
              <div>
                <FieldLabel htmlFor="name">
                  نام و نام‌خانوادگی
                </FieldLabel>

                <div className="relative">
                  <Icon
                    name="user"
                    className="absolute right-4 top-[27px] h-4 w-4 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="مثلاً سارا احمدی"
                    className={`${inputClass} border-slate-200 pr-11 focus:border-indigo-400 focus:ring-indigo-100`}
                  />
                </div>

                <p className="mt-2 text-[11px] text-slate-400">
                  نام خود را به‌صورت کامل وارد کنید.
                </p>
              </div>

              {/* Phone */}
              <div>
                <FieldLabel htmlFor="phone">
                  شماره موبایل
                </FieldLabel>

                <div className="relative">
                  <Icon
                    name="phone"
                    className="absolute right-4 top-[27px] h-4 w-4 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(event) =>
                      setPhone(normalizePhone(event.target.value))
                    }
                    placeholder="0912 000 0000"
                    aria-invalid={phone.length === 11 && !phoneValid}
                    className={`${inputClass} border-slate-200 pr-11 text-right focus:border-indigo-400 focus:ring-indigo-100`}
                  />
                </div>

                <p className="mt-2 text-[11px] text-slate-400">
                  شماره همراه برای پیگیری و تأیید رزرو استفاده می‌شود.
                </p>
              </div>

              {/* National Code */}
              <div className="md:col-span-2">
                <FieldLabel htmlFor="national-code" optional>
                  کد ملی
                </FieldLabel>

                <div className="relative">
                  <Icon
                    name="id"
                    className="absolute right-4 top-[27px] h-4 w-4 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="national-code"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    dir="ltr"
                    value={nationalCode}
                    onChange={(event) =>
                      setNationalCode(
                        toEn(event.target.value).slice(0, 10)
                      )
                    }
                    onBlur={() => setNationalCodeTouched(true)}
                    placeholder="در صورت نیاز، ۱۰ رقم کد ملی"
                    aria-invalid={nationalCodeError}
                    className={`${inputClass} max-w-full border-slate-200 pr-11 focus:border-indigo-400 focus:ring-indigo-100 md:max-w-[calc(50%-10px)] ${
                      nationalCodeError
                        ? "border-rose-400 focus:border-rose-400 focus:ring-rose-100"
                        : ""
                    }`}
                  />
                </div>

                {nationalCodeError ? (
                  <p className="mt-2 text-xs font-medium text-rose-600">
                    کد ملی واردشده معتبر نیست.
                  </p>
                ) : (
                  <p className="mt-2 text-[11px] text-slate-400">
                    این فیلد اجباری نیست و فقط در صورت نیاز تکمیل شود.
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 flex items-start gap-2 rounded-xl bg-indigo-50/70 p-3.5">
              <Icon
                name="lock"
                className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500"
              />

              <p className="text-[11px] leading-6 text-slate-500">
                اطلاعات شما برای مدیریت و پیگیری رزرو استفاده می‌شود.
              </p>
            </div>
          </section>

          {/* OTP Verification */}
          <section
            className={`mx-auto mb-7 max-w-[550px] overflow-hidden rounded-[26px] border bg-white shadow-sm transition-all duration-300 ${
              infoValid
                ? "border-indigo-100 shadow-indigo-100/40"
                : "border-slate-100 opacity-75"
            }`}
          >
            <div className="border-b border-slate-100 bg-gradient-to-l from-indigo-50/80 to-white px-5 py-5 sm:px-7">
              <div className="flex items-center justify-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                  <Icon name="message" className="h-5 w-5" />
                </span>

                <div>
                  <h2 className="text-base font-black text-slate-900">
                    تأیید شماره تماس
                  </h2>

                  <p className="mt-1 text-[11px] text-slate-400">
                    تأیید اطلاعات تماس برای ادامه فرایند
                  </p>
                </div>
              </div>
            </div>

            <div className="px-5 py-6 text-center sm:px-7 sm:py-7">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                <Icon name="shield" className="h-7 w-7" />
              </div>

              <h3 className="text-sm font-extrabold text-slate-800">
                کد تأیید پیامکی
              </h3>

              <p className="mx-auto mt-2 max-w-[350px] text-xs leading-6 text-slate-400">
                {infoValid
                  ? `مرحله ورود کد ${toFa(CODE_LENGTH)} رقمی برای شماره تماس شما فعال شده است.`
                  : "برای فعال شدن مرحله تأیید، ابتدا اطلاعات تماس خود را تکمیل کنید."}
              </p>

              {/* OTP Inputs */}
              <div
                className="mt-6 flex justify-center gap-3"
                dir="ltr"
              >
                {code.map((digit, index) => (
                  <input
                    key={index}
                    ref={(element) => {
                      inputs.current[index] = element;
                    }}
                    type="text"
                    inputMode="numeric"
                    autoComplete={
                      index === 0 ? "one-time-code" : "off"
                    }
                    maxLength={CODE_LENGTH}
                    value={digit ? toFa(digit) : ""}
                    disabled={!infoValid}
                    onChange={(event) =>
                      handleCodeChange(index, event.target.value)
                    }
                    onKeyDown={(event) =>
                      handleKeyDown(index, event)
                    }
                    onFocus={(event) => event.target.select()}
                    aria-label={`رقم ${toFa(index + 1)} کد تأیید`}
                    className={`h-[58px] w-[58px] rounded-2xl border bg-slate-50 text-center text-2xl font-black tabular-nums text-slate-800 outline-none transition-all duration-200 focus:-translate-y-1 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-300 sm:h-[64px] sm:w-[64px] ${
                      digit
                        ? "border-indigo-200 bg-indigo-50/40"
                        : "border-slate-200"
                    }`}
                  />
                ))}
              </div>

              {/* Timer */}
              <div className="mt-5 min-h-7 text-xs text-slate-500">
                {!infoValid ? (
                  <span>پس از تکمیل اطلاعات، این بخش فعال می‌شود.</span>
                ) : seconds > 0 ? (
                  <span className="inline-flex items-center justify-center gap-2">
                    <Icon name="clock" className="h-4 w-4 text-indigo-500" />
                    امکان درخواست مجدد تا {formattedTimer}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={resend}
                    className="inline-flex items-center justify-center gap-2 font-bold text-indigo-600 transition hover:text-violet-700"
                  >
                    <Icon name="refresh" className="h-4 w-4" />
                    درخواست مجدد کد
                  </button>
                )}
              </div>

              {codeComplete && (
                <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-[11px] font-bold text-emerald-700">
                  <Icon name="check" className="h-4 w-4" />
                  کد چهاررقمی وارد شده است.
                </div>
              )}
            </div>
          </section>

          {/* Information Note */}
          <div className="mb-6 flex items-start gap-3 rounded-2xl border border-slate-100 bg-white p-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Icon name="info" className="h-4 w-4" />
            </span>

            <div>
              <p className="text-xs font-extrabold text-slate-700">
                نکته مهم
              </p>

              <p className="mt-1 text-[11px] leading-6 text-slate-400">
                قبل از نهایی کردن رزرو، از صحت نام و شماره تماس خود
                اطمینان حاصل کنید.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Sticky Footer */}
      <footer className="sticky bottom-0 z-20 border-t border-slate-100 bg-white/95 shadow-[0_-8px_30px_rgba(15,23,42,0.04)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-[950px] flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="hidden sm:block">
            <p className="text-xs font-bold text-slate-700">
              {infoValid
                ? "اطلاعات تماس تکمیل شده است"
                : "تکمیل اطلاعات برای ثبت رزرو"}
            </p>

            <p className="mt-1 text-[11px] text-slate-400">
              {infoValid
                ? "می‌توانید فرایند ثبت رزرو را ادامه دهید."
                : "نام و شماره موبایل معتبر خود را وارد کنید."}
            </p>
          </div>

          <button
            type="button"
            disabled={!infoValid}
            className="group flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-indigo-600 to-violet-600 px-6 text-sm font-extrabold text-white shadow-lg shadow-indigo-200/60 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-200 disabled:cursor-not-allowed disabled:from-slate-300 disabled:to-slate-300 disabled:shadow-none disabled:hover:translate-y-0 sm:w-[250px]"
          >
            ثبت و نهایی‌سازی رزرو

            <Icon
              name="arrow"
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
            />
          </button>
        </div>
      </footer>

      {/* Animations */}
      <style jsx>{`
        @keyframes details-enter {
          from {
            opacity: 0;
            transform: translateY(14px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        section {
          animation: details-enter 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          section {
            animation: none;
            transition: none;
          }
        }
      `}</style>
    </div>
  );
}
