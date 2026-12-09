
"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

export type NewPatient = {
  name: string;
  phone: string;
  nationalCode: string;
};

type NumberModalProps = {
  open: boolean;
  onClose: () => void;
  onSubmit: (person: NewPatient) => void;
};

const faDigits = "۰۱۲۳۴۵۶۷۸۹";

const toFa = (value: string | number) =>
  String(value).replace(/\d/g, (digit) => faDigits[Number(digit)]);

const toEn = (value: string) =>
  value
    .replace(/[۰-۹٠-٩]/g, (digit) => {
      const code = digit.charCodeAt(0);
      return String(
        code >= 0x06f0 ? code - 0x06f0 : code - 0x0660
      );
    })
    .replace(/[^0-9]/g, "");

const cleanName = (value: string) =>
  value
    .replace(/[^\p{L}\s\u200c]/gu, "")
    .replace(/^\s+/, "")
    .replace(/\s{2,}/g, " ");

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
  const normalized = toEn(code);

  if (!/^\d{10}$/.test(normalized)) return false;
  if (/^(\d)\1{9}$/.test(normalized)) return false;

  const digits = normalized.split("").map(Number);

  const sum = digits
    .slice(0, 9)
    .reduce(
      (total, digit, index) =>
        total + digit * (10 - index),
      0
    );

  const remainder = sum % 11;
  const checkDigit =
    remainder < 2 ? remainder : 11 - remainder;

  return digits[9] === checkDigit;
};

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name:
    | "user"
    | "phone"
    | "id"
    | "x"
    | "check"
    | "sparkles"
    | "shield"
    | "info"
    | "arrow"
    | "calendar"
    | "building";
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

    case "x":
      return (
        <svg {...props}>
          <path d="m18 6-12 12M6 6l12 12" />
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

    case "building":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M9 21V9h6v12M7 7h.01M17 7h.01M7 11h.01M17 11h.01" />
        </svg>
      );

    default:
      return null;
  }
}

const inputClass =
  "mt-2.5 h-[54px] w-full rounded-2xl border bg-slate-50/70 px-4 text-sm font-medium text-slate-800 outline-none transition-all duration-200 placeholder:font-normal placeholder:text-slate-400 hover:border-slate-300 focus:bg-white focus:ring-4 sm:h-[58px]";

const okBorder =
  "border-slate-200 focus:border-indigo-400 focus:ring-indigo-100";

const badBorder =
  "border-rose-400 focus:border-rose-500 focus:ring-rose-100";

export default function NumberModal({
  open,
  onClose,
  onSubmit,
}: NumberModalProps) {
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [nationalCode, setNationalCode] = useState("");

  const [nameTouched, setNameTouched] = useState(false);
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [nationalCodeTouched, setNationalCodeTouched] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setMounted(true);

      const timer = window.setTimeout(
        () => setVisible(true),
        20
      );

      return () => window.clearTimeout(timer);
    }

    setVisible(false);

    const timer = window.setTimeout(() => {
      setMounted(false);
      setName("");
      setPhone("");
      setNationalCode("");

      setNameTouched(false);
      setPhoneTouched(false);
      setNationalCodeTouched(false);
    }, 300);

    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!visible) return;

    const timer = window.setTimeout(
      () => nameRef.current?.focus(),
      250
    );

    return () => window.clearTimeout(timer);
  }, [visible]);

  useEffect(() => {
    if (!open) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!mounted) return;

    const previous = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [mounted]);

  if (!mounted) return null;

  const nameValid = name.trim().length >= 2;

  const phoneValid = /^09\d{9}$/.test(phone);

  const phoneError =
    phoneTouched && phone.length > 0 && !phoneValid;

  const nationalCodeValid =
    nationalCode.length === 0 ||
    isValidNationalCode(nationalCode);

  const nationalCodeError =
    nationalCodeTouched &&
    nationalCode.length > 0 &&
    !nationalCodeValid;

  const canSubmit =
    nameValid && phoneValid && nationalCodeValid;

  const reveal = (index: number) => ({
    className: `transition-all duration-300 ease-out motion-reduce:transition-none ${
      visible
        ? "translate-y-0 opacity-100"
        : "translate-y-3 opacity-0"
    }`,
    style: {
      transitionDelay: visible
        ? `${120 + index * 65}ms`
        : "0ms",
    },
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setNameTouched(true);
    setPhoneTouched(true);
    setNationalCodeTouched(true);

    if (!canSubmit) return;

    onSubmit({
      name: name.trim(),
      phone,
      nationalCode,
    });

    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="manual-appointment-title"
      aria-describedby="manual-appointment-description"
    >
      {/* Backdrop */}
      <button
        type="button"
        tabIndex={visible ? 0 : -1}
        aria-label="بستن پنجره"
        onClick={onClose}
        className={`absolute inset-0 cursor-default bg-slate-950/55 backdrop-blur-sm transition-opacity duration-300 motion-reduce:transition-none ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Modal */}
      <form
        dir="rtl"
        onSubmit={handleSubmit}
        noValidate
        className={`relative flex max-h-[92vh] w-full max-w-[500px] flex-col overflow-hidden rounded-t-[28px] border border-white/60 bg-white text-right shadow-2xl shadow-slate-950/20 transition-all duration-300 ease-out motion-reduce:transition-none sm:rounded-[28px] ${
          visible
            ? "translate-y-0 opacity-100 sm:scale-100"
            : "translate-y-full opacity-0 sm:translate-y-6 sm:scale-95"
        }`}
      >
        {/* Header */}
        <header className="relative shrink-0 overflow-hidden bg-gradient-to-l from-[#111b39] via-[#203a67] to-[#176d72] px-5 py-5 text-white sm:px-7 sm:py-6">
          <div className="pointer-events-none absolute -left-10 -top-20 h-48 w-48 rounded-full border-[25px] border-white/[0.05]" />

          <div className="relative flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-teal-100 shadow-inner">
                <Icon name="calendar" className="h-6 w-6" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h2
                    id="manual-appointment-title"
                    className="text-base font-black sm:text-lg"
                  >
                    ثبت نوبت جدید
                  </h2>
                </div>

                <p
                  id="manual-appointment-description"
                  className="mt-1 text-[11px] leading-5 text-slate-200/75"
                >
                  افزودن رزرو جدید به‌صورت دستی
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="بستن"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-all duration-200 hover:rotate-90 hover:bg-white/20"
            >
              <Icon name="x" className="h-5 w-5" />
            </button>
          </div>
        </header>

        {/* Form Content */}
        <div className="overflow-y-auto overscroll-contain px-5 py-6 sm:px-7">
          <div className="mb-6">
            <h3 className="text-sm font-extrabold text-slate-800">
              اطلاعات رزروکننده
            </h3>

            <p className="mt-1.5 text-xs leading-6 text-slate-400">
              مشخصات فردی و راه ارتباطی رزروکننده را وارد کنید.
            </p>
          </div>

          <div className="space-y-5">

            {/* Name */}
            <div {...reveal(0)}>
              <label
                htmlFor="manual-name"
                className="text-sm font-bold text-slate-800"
              >
                نام و نام‌خانوادگی
              </label>

              <div className="relative">
                <Icon
                  name="user"
                  className="absolute right-4 top-[27px] h-4 w-4 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="manual-name"
                  ref={nameRef}
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => {
                    setName(cleanName(event.target.value));
                  }}
                  onBlur={() => setNameTouched(true)}
                  placeholder="مثلاً مریم احمدی"
                  aria-invalid={nameTouched && !nameValid}
                  className={`${inputClass} pr-11 ${
                    nameTouched && !nameValid
                      ? badBorder
                      : okBorder
                  }`}
                />
              </div>

              {nameTouched && !nameValid && (
                <p className="mt-2 text-xs font-medium text-rose-600">
                  نام و نام‌خانوادگی باید حداقل دو حرف داشته باشد.
                </p>
              )}
            </div>

            {/* Phone */}
            <div {...reveal(1)}>
              <label
                htmlFor="manual-phone"
                className="text-sm font-bold text-slate-800"
              >
                شماره موبایل
              </label>

              <div className="relative">
                <Icon
                  name="phone"
                  className="absolute right-4 top-[27px] h-4 w-4 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="manual-phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  dir="ltr"
                  value={toFa(phone)}
                  onChange={(event) => {
                    setPhone(
                      normalizePhone(event.target.value)
                    );
                  }}
                  onBlur={() => setPhoneTouched(true)}
                  placeholder="۰۹۱۲ ۰۰۰ ۰۰۰۰"
                  aria-invalid={phoneError}
                  className={`${inputClass} pr-11 text-right ${
                    phoneError ? badBorder : okBorder
                  }`}
                />
              </div>

              {phoneError && (
                <p className="mt-2 text-xs font-medium text-rose-600">
                  شماره موبایل باید با ۰۹ شروع شود و ۱۱ رقم باشد.
                </p>
              )}

              {!phoneError && (
                <p className="mt-2 text-[10px] text-slate-400">
                  شماره تماس برای پیگیری و اطلاع‌رسانی رزرو استفاده می‌شود.
                </p>
              )}
            </div>

            {/* National Code */}
            <div {...reveal(2)}>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="manual-national-code"
                  className="text-sm font-bold text-slate-800"
                >
                  کد ملی
                </label>

                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-400">
                  اختیاری
                </span>
              </div>

              <div className="relative">
                <Icon
                  name="id"
                  className="absolute right-4 top-[27px] h-4 w-4 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="manual-national-code"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  dir="ltr"
                  maxLength={10}
                  value={toFa(nationalCode)}
                  onChange={(event) => {
                    setNationalCode(
                      toEn(event.target.value).slice(0, 10)
                    );
                  }}
                  onBlur={() => setNationalCodeTouched(true)}
                  placeholder="۱۰ رقم کد ملی"
                  aria-invalid={nationalCodeError}
                  className={`${inputClass} pr-11 text-right ${
                    nationalCodeError
                      ? badBorder
                      : okBorder
                  }`}
                />
              </div>

              {nationalCodeError ? (
                <p className="mt-2 text-xs font-medium text-rose-600">
                  کد ملی واردشده معتبر نیست.
                </p>
              ) : (
                <p className="mt-2 text-[10px] leading-5 text-slate-400">
                  در صورت نیاز به ثبت کد ملی، این قسمت را تکمیل کنید.
                </p>
              )}
            </div>
          </div>

          {/* Information */}
          <div
            {...reveal(3)}
            className={`${reveal(3).className} mt-6 flex items-start gap-2 rounded-xl border border-indigo-100 bg-indigo-50/70 p-3.5`}
            style={reveal(3).style}
          >
            <Icon
              name="shield"
              className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500"
            />

            <p className="text-[11px] leading-6 text-slate-500">
              اطلاعات واردشده برای ثبت و مدیریت رزرو استفاده خواهد شد.
              لطفاً از صحت شماره تماس اطمینان حاصل کنید.
            </p>
          </div>
        </div>

        {/* Footer */}
        <footer
          {...reveal(4)}
          className={`${reveal(4).className} shrink-0 border-t border-slate-100 bg-white px-5 py-4 sm:px-7`}
          style={reveal(4).style}
        >
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-start">
            <button
              type="submit"
              disabled={!canSubmit}
              className="group flex h-[50px] items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-indigo-600 to-violet-600 px-7 text-sm font-bold text-white shadow-lg shadow-indigo-200/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:from-slate-300 disabled:to-slate-300 disabled:shadow-none disabled:hover:translate-y-0 sm:min-w-[155px]"
            >
              <Icon name="check" className="h-4 w-4" />
              ثبت نوبت

              <Icon
                name="arrow"
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
              />
            </button>

            <button
              type="button"
              onClick={onClose}
              className="h-[50px] rounded-xl border border-slate-200 bg-white px-7 text-sm font-bold text-slate-600 transition-all duration-200 hover:border-slate-300 hover:bg-slate-50 sm:min-w-[120px]"
            >
              انصراف
            </button>
          </div>
        </footer>
      </form>

      {/* Animations */}
      <style jsx>{`
        @keyframes modal-overlay-enter {
          from {
            opacity: 0;
          }

          to {
            opacity: 1;
          }
        }

        .animate-modal-overlay {
          animation: modal-overlay-enter 0.3s ease both;
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
}
