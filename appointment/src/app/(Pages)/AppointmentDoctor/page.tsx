
"use client";

import { useEffect, useMemo, useState } from "react";
import Sidebar from "./../../../component/SideBar";
import NumberModal, {
  type NewPatient as NewAppointmentPerson,
} from "./../../../component/NumberModal";

type Status = "done" | "waiting" | "cancelled";
type FilterStatus = "all" | Status;

type Appointment = {
  id: number;
  time: string;
  patient: string;
  phone: string;
  nationalCode?: string;
  status: Status;
};

const faDigits = "۰۱۲۳۴۵۶۷۸۹";

const toFa = (value: string | number) =>
  String(value).replace(/\d/g, (digit) => faDigits[Number(digit)]);

const formatPhone = (phone: string) => {
  const digits = phone.replace(/\D/g, "");

  if (digits.length === 11) {
    return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`;
  }

  return phone;
};

const normalizeSearch = (value: string) =>
  value
    .replace(/[۰-۹]/g, (digit) =>
      String(faDigits.indexOf(digit))
    )
    .replace(/[٠-٩]/g, (digit) =>
      String("٠١٢٣٤٥٦٧٨٩".indexOf(digit))
    )
    .replace(/[\s\-()]/g, "")
    .toLowerCase();

const initialAppointments: Appointment[] = [
  {
    id: 1,
    time: "16:00",
    patient: "مریم احمدی",
    phone: "0912 000 0000",
    status: "done",
  },
  {
    id: 2,
    time: "16:30",
    patient: "علی رضوی",
    phone: "0912 000 0000",
    status: "done",
  },
  {
    id: 3,
    time: "17:00",
    patient: "نرگس حسینی",
    phone: "0912 000 0000",
    status: "waiting",
  },
  {
    id: 4,
    time: "17:30",
    patient: "رضا کاظمی",
    phone: "0912 000 0000",
    status: "waiting",
  },
  {
    id: 5,
    time: "19:00",
    patient: "حسین نوری",
    phone: "0912 000 0000",
    status: "cancelled",
  },
];

const statusConfig: Record<
  Status,
  {
    label: string;
    className: string;
    dotClass: string;
  }
> = {
  done: {
    label: "انجام شده",
    className: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    dotClass: "bg-emerald-500",
  },
  waiting: {
    label: "در انتظار",
    className: "bg-amber-50 text-amber-700 ring-amber-100",
    dotClass: "bg-amber-500",
  },
  cancelled: {
    label: "لغو شده",
    className: "bg-rose-50 text-rose-700 ring-rose-100",
    dotClass: "bg-rose-500",
  },
};

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name:
    | "calendar"
    | "clock"
    | "check"
    | "x"
    | "search"
    | "plus"
    | "users"
    | "sparkles"
    | "phone"
    | "arrow";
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

    case "plus":
      return (
        <svg {...props}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      );

    case "users":
      return (
        <svg {...props}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="10" cy="7" r="4" />
          <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );

    case "sparkles":
      return (
        <svg {...props}>
          <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
          <path d="m19 14 1 2.5 2 1-2 1-1 2.5-1-2.5-2-1 2-1 1-2.5Z" />
        </svg>
      );

    case "phone":
      return (
        <svg {...props}>
          <path d="M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 3a13 13 0 0 1-6-6l3-2-3-6Z" />
        </svg>
      );

    case "arrow":
      return (
        <svg {...props}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );

    default:
      return null;
  }
}

function StatusBadge({ status }: { status: Status }) {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold ring-1 ring-inset ${config.className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dotClass}`} />
      {config.label}
    </span>
  );
}

type ActionsProps = {
  status: Status;
  confirming: boolean;
  onAskCancel: () => void;
  onConfirm: () => void;
  onDismiss: () => void;
};

function Actions({
  status,
  confirming,
  onAskCancel,
  onConfirm,
  onDismiss,
}: ActionsProps) {
  if (status !== "waiting") {
    return (
      <span className="text-xs text-slate-300">—</span>
    );
  }

  if (confirming) {
    return (
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onConfirm}
          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-rose-600 px-3 text-xs font-bold text-white shadow-sm shadow-rose-200 transition-all duration-200 hover:-translate-y-0.5 hover:bg-rose-700 active:translate-y-0"
        >
          <Icon name="check" className="h-3.5 w-3.5" />
          تأیید لغو
        </button>

        <button
          type="button"
          onClick={onDismiss}
          className="h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-600 transition-all hover:bg-slate-50"
        >
          انصراف
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onAskCancel}
      className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-rose-100 bg-rose-50 px-3.5 text-xs font-bold text-rose-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-rose-200 hover:bg-rose-100 active:translate-y-0"
    >
      <Icon name="x" className="h-3.5 w-3.5" />
      لغو نوبت
    </button>
  );
}

export default function AppointmentsPage() {
  const [appointments, setAppointments] =
    useState<Appointment[]>(initialAppointments);

  const [confirmId, setConfirmId] = useState<number | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] =
    useState<FilterStatus>("all");
  const [search, setSearch] = useState("");
  const [today, setToday] = useState("امروز");

  useEffect(() => {
    const formattedDate = new Intl.DateTimeFormat(
      "fa-IR-u-ca-persian",
      {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    ).format(new Date());

    setToday(formattedDate);
  }, []);

  const stats = useMemo(() => {
    return {
      all: appointments.length,
      waiting: appointments.filter(
        (item) => item.status === "waiting"
      ).length,
      done: appointments.filter(
        (item) => item.status === "done"
      ).length,
      cancelled: appointments.filter(
        (item) => item.status === "cancelled"
      ).length,
    };
  }, [appointments]);

  const filteredAppointments = useMemo(() => {
    const normalizedQuery = normalizeSearch(search);

    return appointments.filter((item) => {
      const matchesStatus =
        activeFilter === "all" || item.status === activeFilter;

      const matchesSearch =
        !normalizedQuery ||
        normalizeSearch(item.patient).includes(normalizedQuery) ||
        normalizeSearch(item.phone).includes(normalizedQuery) ||
        normalizeSearch(item.time).includes(normalizedQuery);

      return matchesStatus && matchesSearch;
    });
  }, [appointments, activeFilter, search]);

  const cancelAppointment = (id: number) => {
    setAppointments((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, status: "cancelled" }
          : item
      )
    );

    setConfirmId(null);
  };

  const addAppointment = (person: NewAppointmentPerson) => {
    setAppointments((current) => [
      ...current,
      {
        id: Date.now(),
        time: "—",
        patient: person.name,
        phone: formatPhone(person.phone),
        nationalCode: person.nationalCode,
        status: "waiting",
      },
    ]);

    setModalOpen(false);
  };

  const filterItems: {
    key: FilterStatus;
    label: string;
    value: number;
    icon: "calendar" | "clock" | "check" | "x";
    description: string;
    iconStyle: string;
    activeStyle: string;
  }[] = [
    {
      key: "all",
      label: "همه نوبت‌ها",
      value: stats.all,
      icon: "calendar",
      description: "مجموع رزروها",
      iconStyle: "bg-indigo-50 text-indigo-600",
      activeStyle: "ring-indigo-200 border-indigo-200",
    },
    {
      key: "waiting",
      label: "در انتظار",
      value: stats.waiting,
      icon: "clock",
      description: "نوبت‌های پیش رو",
      iconStyle: "bg-amber-50 text-amber-600",
      activeStyle: "ring-amber-200 border-amber-200",
    },
    {
      key: "done",
      label: "انجام شده",
      value: stats.done,
      icon: "check",
      description: "خدمات تکمیل شده",
      iconStyle: "bg-emerald-50 text-emerald-600",
      activeStyle: "ring-emerald-200 border-emerald-200",
    },
    {
      key: "cancelled",
      label: "لغو شده",
      value: stats.cancelled,
      icon: "x",
      description: "رزروهای لغو شده",
      iconStyle: "bg-rose-50 text-rose-600",
      activeStyle: "ring-rose-200 border-rose-200",
    },
  ];

  return (
    <div
      dir="rtl"
      className="flex min-h-screen flex-col bg-[#f7f8fc] text-right text-slate-800 md:flex-row"
    >
      <Sidebar />

      <main className="relative min-w-0 flex-1 overflow-hidden px-4 py-6 sm:px-6 sm:py-8 lg:px-10">
        <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-indigo-100/40 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 top-[480px] h-80 w-80 rounded-full bg-teal-100/40 blur-3xl" />

        <div className="relative mx-auto max-w-[1250px]">
          {/* Page Header */}
          <header className="mb-7 flex flex-wrap items-center justify-between gap-5">
            <div className="flex items-start gap-3">
              <div className="hidden h-12 w-12 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow-sm ring-1 ring-slate-100 sm:flex">
                <Icon name="calendar" className="h-6 w-6" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-[30px]">
                    مدیریت نوبت‌ها
                  </h1>

                  <span className="hidden rounded-full bg-indigo-50 px-2.5 py-1 text-[10px] font-bold text-indigo-600 sm:inline-flex">
                    مدیریت رزروها
                  </span>
                </div>

                <p className="mt-1.5 text-sm text-slate-500">
                  تمام نوبت‌ها و رزروهای خود را در یک نگاه مدیریت کنید.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-indigo-600 to-violet-600 px-5 text-sm font-bold text-white shadow-lg shadow-indigo-200/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-200 sm:w-auto"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/15 transition-transform duration-300 group-hover:rotate-90">
                <Icon name="plus" className="h-4 w-4" />
              </span>
              ثبت نوبت جدید
            </button>
          </header>

          {/* Welcome Banner */}
          <section className="relative mb-7 overflow-hidden rounded-[28px] bg-gradient-to-l from-[#101d3c] via-[#18365a] to-[#126d72] px-5 py-7 text-white shadow-xl shadow-slate-200/70 sm:px-8 sm:py-8">
            <div className="pointer-events-none absolute -left-12 -top-24 h-72 w-72 rounded-full border-[35px] border-white/[0.04]" />
            <div className="pointer-events-none absolute -left-5 bottom-[-110px] h-64 w-64 rounded-full bg-teal-300/10 blur-2xl" />
            <div className="pointer-events-none absolute right-[45%] top-[-110px] h-64 w-64 rounded-full bg-indigo-400/10 blur-3xl" />

            <div className="relative flex flex-wrap items-center justify-between gap-6">
              <div className="max-w-[600px]">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-teal-100 backdrop-blur-md">
                  <Icon name="sparkles" className="h-3.5 w-3.5" />
                  مرکز مدیریت رزروها
                </div>

                <h2 className="text-xl font-black leading-relaxed sm:text-2xl">
                  برنامه امروزت را هوشمندانه مدیریت کن!
                </h2>

                <p className="mt-2 max-w-[500px] text-sm leading-7 text-slate-200/80">
                  نوبت‌های ثبت‌شده، افراد منتظر و خدمات انجام‌شده را
                  به‌آسانی بررسی و مدیریت کن.
                </p>
              </div>

              <div className="min-w-[180px] rounded-2xl border border-white/15 bg-white/10 p-4 shadow-inner backdrop-blur-lg">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
                  <Icon name="calendar" className="h-4 w-4 text-teal-200" />
                  تاریخ امروز
                </div>

                <p className="mt-2 text-sm font-extrabold text-white sm:text-base">
                  {today}
                </p>

                <div className="mt-3 h-px bg-white/10" />

                <p className="mt-3 text-xs text-teal-100/80">
                  نمای کلی برنامه روزانه
                </p>
              </div>
            </div>
          </section>

          {/* Statistics */}
          <section className="mb-7 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
            {filterItems.map((item, index) => {
              const active = activeFilter === item.key;

              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveFilter(item.key)}
                  className={`appointment-enter group relative overflow-hidden rounded-[22px] border bg-white p-4 text-right shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5 ${
                    active
                      ? `border-indigo-200 ring-2 ${item.activeStyle}`
                      : "border-slate-100 hover:border-slate-200"
                  }`}
                  style={{ animationDelay: `${index * 70}ms` }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${item.iconStyle}`}>
                      <Icon name={item.icon} className="h-5 w-5" />
                    </div>

                    <span className="text-[11px] font-medium text-slate-400">
                      {item.description}
                    </span>
                  </div>

                  <div className="mt-5 flex items-end justify-between gap-2">
                    <div>
                      <p className="text-2xl font-black tabular-nums text-slate-900 sm:text-3xl">
                        {toFa(item.value)}
                      </p>
                      <p className="mt-1 text-xs font-bold text-slate-500 sm:text-sm">
                        {item.label}
                      </p>
                    </div>

                    <span
                      className={`mb-1 flex h-7 w-7 items-center justify-center rounded-full transition-all ${
                        active
                          ? "bg-indigo-600 text-white"
                          : "bg-slate-50 text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600"
                      }`}
                    >
                      <Icon name="arrow" className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </section>

          {/* Appointments */}
          <section className="overflow-hidden rounded-[26px] border border-slate-100 bg-white shadow-sm shadow-slate-200/50">
            <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-extrabold text-slate-900">
                    فهرست نوبت‌ها
                  </h2>

                  <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-600">
                    {toFa(filteredAppointments.length)}
                  </span>
                </div>

                <p className="mt-1 text-xs text-slate-400">
                  اطلاعات و وضعیت تمام رزروهای ثبت‌شده
                </p>
              </div>

              <div className="relative w-full lg:max-w-[320px]">
                <Icon
                  name="search"
                  className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="جست‌وجوی نام، شماره تماس یا ساعت..."
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 pr-11 pl-4 text-xs font-medium text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="پاک کردن جست‌وجو"
                    className="absolute left-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
                  >
                    <Icon name="x" className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-2 overflow-x-auto border-b border-slate-100 px-5 py-3.5 sm:px-6">
              {filterItems.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveFilter(item.key)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition-all duration-200 ${
                    activeFilter === item.key
                      ? "bg-slate-900 text-white shadow-md shadow-slate-200"
                      : "bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                  }`}
                >
                  {item.label}
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[10px] tabular-nums ${
                      activeFilter === item.key
                        ? "bg-white/15 text-white"
                        : "bg-white text-slate-500"
                    }`}
                  >
                    {toFa(item.value)}
                  </span>
                </button>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50/80 text-xs font-bold text-slate-500">
                    <th className="px-6 py-4 text-right font-bold">
                      زمان نوبت
                    </th>
                    <th className="px-6 py-4 text-right font-bold">
                      نام مراجعه‌کننده
                    </th>
                    <th className="px-6 py-4 text-right font-bold">
                      شماره تماس
                    </th>
                    <th className="px-6 py-4 text-right font-bold">
                      وضعیت
                    </th>
                    <th className="px-6 py-4 text-right font-bold">
                      عملیات
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredAppointments.map((item, index) => (
                    <tr
                      key={item.id}
                      className="appointment-enter border-t border-slate-100 transition-colors duration-200 hover:bg-indigo-50/30"
                      style={{ animationDelay: `${index * 45}ms` }}
                    >
                      <td className="px-6 py-5">
                        <div className="inline-flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 font-bold text-slate-700">
                          <Icon
                            name="clock"
                            className="h-3.5 w-3.5 text-indigo-500"
                          />
                          {toFa(item.time)}
                        </div>
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-violet-100 text-sm font-black text-indigo-600">
                            {item.patient.charAt(0)}
                          </div>

                          <span className="font-bold text-slate-800">
                            {item.patient}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-5">
                        <div
                          dir="ltr"
                          className="inline-flex items-center gap-2 text-sm font-medium tabular-nums text-slate-500"
                        >
                          <Icon
                            name="phone"
                            className="h-3.5 w-3.5 text-slate-400"
                          />
                          {toFa(item.phone)}
                        </div>
                      </td>

                      <td className="px-6 py-5">
                        <StatusBadge status={item.status} />
                      </td>

                      <td className="px-6 py-5">
                        <Actions
                          status={item.status}
                          confirming={confirmId === item.id}
                          onAskCancel={() => setConfirmId(item.id)}
                          onConfirm={() => cancelAppointment(item.id)}
                          onDismiss={() => setConfirmId(null)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredAppointments.length === 0 && (
                <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-500">
                    <Icon name="search" className="h-7 w-7" />
                  </div>

                  <h3 className="text-sm font-extrabold text-slate-800">
                    نوبتی پیدا نشد!
                  </h3>

                  <p className="mt-2 max-w-[300px] text-xs leading-6 text-slate-400">
                    موردی با این مشخصات وجود ندارد. عبارت جست‌وجو یا
                    فیلتر انتخاب‌شده را تغییر دهید.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setActiveFilter("all");
                    }}
                    className="mt-4 rounded-xl bg-indigo-50 px-4 py-2.5 text-xs font-bold text-indigo-600 transition hover:bg-indigo-100"
                  >
                    نمایش همه نوبت‌ها
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Cards */}
            <div className="space-y-3 p-4 md:hidden">
              {filteredAppointments.map((item, index) => (
                <article
                  key={item.id}
                  className="appointment-enter rounded-2xl border border-slate-100 bg-white p-4 transition-all duration-200 hover:border-indigo-100 hover:shadow-md"
                  style={{ animationDelay: `${index * 45}ms` }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-violet-100 text-base font-black text-indigo-600">
                        {item.patient.charAt(0)}
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-extrabold text-slate-800">
                          {item.patient}
                        </h3>

                        <div
                          dir="ltr"
                          className="mt-1 inline-flex items-center gap-1.5 text-xs tabular-nums text-slate-400"
                        >
                          <Icon name="phone" className="h-3 w-3" />
                          {toFa(item.phone)}
                        </div>
                      </div>
                    </div>

                    <StatusBadge status={item.status} />
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Icon
                        name="clock"
                        className="h-4 w-4 text-indigo-500"
                      />
                      <span>زمان نوبت:</span>
                      <span className="font-extrabold text-slate-800">
                        {toFa(item.time)}
                      </span>
                    </div>

                    <Actions
                      status={item.status}
                      confirming={confirmId === item.id}
                      onAskCancel={() => setConfirmId(item.id)}
                      onConfirm={() => cancelAppointment(item.id)}
                      onDismiss={() => setConfirmId(null)}
                    />
                  </div>
                </article>
              ))}

              {filteredAppointments.length === 0 && (
                <div className="flex flex-col items-center justify-center rounded-2xl bg-slate-50 px-5 py-12 text-center">
                  <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-indigo-500 shadow-sm">
                    <Icon name="search" className="h-6 w-6" />
                  </div>

                  <h3 className="text-sm font-extrabold text-slate-800">
                    نتیجه‌ای پیدا نشد
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-slate-400">
                    جست‌وجو یا فیلتر را تغییر دهید.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setActiveFilter("all");
                    }}
                    className="mt-4 rounded-xl bg-indigo-100 px-4 py-2.5 text-xs font-bold text-indigo-700"
                  >
                    نمایش همه نوبت‌ها
                  </button>
                </div>
              )}
            </div>

            {/* Table Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/60 px-5 py-4 text-xs text-slate-400 sm:px-6">
              <span>
                نمایش {toFa(filteredAppointments.length)} از{" "}
                {toFa(appointments.length)} نوبت
              </span>

              <span className="inline-flex items-center gap-1.5 font-medium">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                اطلاعات رزروها
              </span>
            </div>
          </section>

          {/* Bottom Note */}
          <div className="mt-5 flex items-center justify-center gap-2 text-[11px] text-slate-400">
            <Icon name="sparkles" className="h-3.5 w-3.5 text-indigo-400" />
            مدیریت ساده‌تر، برنامه‌ریزی دقیق‌تر
          </div>
        </div>
      </main>

      <NumberModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={addAppointment}
      />

      <style jsx>{`
        @keyframes appointment-enter {
          from {
            opacity: 0;
            transform: translateY(12px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .appointment-enter {
          animation: appointment-enter 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .appointment-enter {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
