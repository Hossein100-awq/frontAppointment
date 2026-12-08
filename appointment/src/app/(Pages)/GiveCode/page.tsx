"use client";

import { useState } from "react";
import Link from "next/link";

const faDigits = "۰۱۲۳۴۵۶۷۸۹";

const toFa = (value: string | number) =>
  String(value).replace(/\d/g, (d) => faDigits[Number(d)]);

const booking = {
  doctor: "دکتر سارا کریمی",
  time: "شنبه ۲ آبان، ۱۷:۰۰",
  address: "[آدرس مطب]",
  trackingCode: "482917",
};

export default function BookingSuccessPage() {
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [cancelled, setCancelled] = useState(false);

  const handleCancel = () => {
    setCancelled(true);
    setConfirmCancel(false);
  };

  return (
    <div dir="rtl" className="flex min-h-screen flex-col bg-[#f1f5f9] text-right">
      <main className="flex-1 py-10 sm:py-14">
        <div className="mx-auto max-w-[1096px] px-4">
          <div className="flex flex-col items-center text-center">
            <div
              className={`grid size-20 place-items-center rounded-full ${
                cancelled ? "bg-red-100" : "bg-emerald-100"
              }`}
            >
              {cancelled ? (
                <svg
                  width="34"
                  height="34"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#b91c1c"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              ) : (
                <svg
                  width="34"
                  height="34"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#047857"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              )}
            </div>
            <h1 className="mt-5 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {cancelled ? "نوبت شما لغو شد" : "نوبت شما ثبت شد"}
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              {cancelled
                ? "نوبت شما با موفقیت لغو شد"
                : "پیامک تأیید برایتان ارسال شد"}
            </p>
          </div>

          <section className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white">
            <dl>
              <div className="flex items-center justify-between gap-3 px-5 py-4 text-sm sm:px-6">
                <dt className="text-slate-500">پزشک</dt>
                <dd className="font-bold text-slate-900">{booking.doctor}</dd>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-slate-200 px-5 py-4 text-sm sm:px-6">
                <dt className="text-slate-500">زمان</dt>
                <dd className="font-bold text-slate-900">{booking.time}</dd>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-slate-200 px-5 py-4 text-sm sm:px-6">
                <dt className="text-slate-500">آدرس</dt>
                <dd className="font-bold text-slate-900">{booking.address}</dd>
              </div>
            </dl>

            <div className="border-t-2 border-dashed border-slate-300 bg-slate-50 px-5 py-4 sm:px-6">
              <p className="text-xs text-slate-500">کد پیگیری</p>
              <p className="mt-1 text-4xl font-extrabold tracking-wide text-slate-900">
                {toFa(booking.trackingCode)}
              </p>
            </div>
          </section>

          {confirmCancel ? (
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4">
              <p className="text-sm font-bold text-red-800">
                مطمئنید که می‌خواهید این نوبت را لغو کنید؟
              </p>
              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="h-11 rounded-xl bg-red-600 px-6 text-sm font-bold text-white transition hover:bg-red-700"
                >
                  بله، لغو شود
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmCancel(false)}
                  className="h-11 rounded-xl border border-slate-300 bg-white px-6 text-sm font-bold text-slate-900 transition hover:bg-slate-50"
                >
                  انصراف
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-5 flex items-center justify-between gap-3 px-1 text-sm font-bold">
              {cancelled ? (
                <span />
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmCancel(true)}
                  className="text-red-700 transition hover:text-red-800"
                >
                  لغو نوبت
                </button>
              )}
              <Link
                href="/LandingPage"
                className="text-[#0b6e75] transition hover:text-[#095a60]"
              >
                بازگشت به صفحه پزشک
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}