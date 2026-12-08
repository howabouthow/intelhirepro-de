"use client";

import React, { useMemo, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { fbqTrack } from "@/lib/pixel";
import { ttqTrack } from "@/lib/tiktok";

const BOT_USERNAME =
  process.env.NEXT_PUBLIC_BOT_USERNAME || "assigningjob_bot";

const COUNTRIES = [
  { iso: "mm", name: "Myanmar", dial: "+95", flag: "🇲🇲" },
  { iso: "th", name: "Thailand", dial: "+66", flag: "🇹🇭" },
  { iso: "sg", name: "Singapore", dial: "+65", flag: "🇸🇬" },
  { iso: "my", name: "Malaysia", dial: "+60", flag: "🇲🇾" },
  { iso: "de", name: "Germany", dial: "+49", flag: "🇩🇪" },
  { iso: "pl", name: "Poland", dial: "+48", flag: "🇵🇱" },
  { iso: "in", name: "India", dial: "+91", flag: "🇮🇳" },
  { iso: "eg", name: "Egypt", dial: "+20", flag: "🇪🇬" },
  { iso: "tr", name: "Turkey", dial: "+90", flag: "🇹🇷" },
  { iso: "sy", name: "Syria", dial: "+963", flag: "🇸🇾" },
  { iso: "us", name: "USA/Canada", dial: "+1", flag: "🇺🇸" },
  { iso: "id", name: "Indonesia", dial: "+62", flag: "🇮🇩" },
  { iso: "ph", name: "Philippines", dial: "+63", flag: "🇵🇭" },
  { iso: "vn", name: "Vietnam", dial: "+84", flag: "🇻🇳" },
  { iso: "bd", name: "Bangladesh", dial: "+880", flag: "🇧🇩" },
  { iso: "pk", name: "Pakistan", dial: "+92", flag: "🇵🇰" },
  { iso: "np", name: "Nepal", dial: "+977", flag: "🇳🇵" },
  { iso: "lk", name: "Sri Lanka", dial: "+94", flag: "🇱🇰" },
  { iso: "au", name: "Australia", dial: "+61", flag: "🇦🇺" },
  { iso: "za", name: "South Africa", dial: "+27", flag: "🇿🇦" },
  { iso: "fr", name: "France", dial: "+33", flag: "🇫🇷" },
  { iso: "gb", name: "United Kingdom", dial: "+44", flag: "🇬🇧" },
  { iso: "ae", name: "UAE", dial: "+971", flag: "🇦🇪" },
];

const isMobile = () =>
  /iPhone|iPad|iPod|Android/i.test(
    typeof navigator === "undefined" ? "" : navigator.userAgent
  );

const onlyDigits = (value: string) => value.replace(/\D+/g, "");

const normalizeLocalPhone = (dial: string, value: string) => {
  const countryCode = onlyDigits(dial);
  let localNumber = onlyDigits(value);

  while (localNumber.startsWith("00")) {
    localNumber = localNumber.slice(2);
  }

  if (
    countryCode &&
    localNumber.startsWith(countryCode) &&
    localNumber.length > countryCode.length
  ) {
    localNumber = localNumber.slice(countryCode.length);
  }

  localNumber = localNumber.replace(/^0+/, "");
  return localNumber;
};

type LeadApiResponse = {
  ok?: boolean;
  id?: number;
  workCode?: string;
  work_code?: string;
  phone_e164?: string;
  isNew?: boolean;
  error?: string;
};

export default function ApplicationForm() {
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState<"male" | "female">("male");
  const [age, setAge] = useState<string>("");

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submittedIsNew, setSubmittedIsNew] = useState(false);
  const [submittedLeadId, setSubmittedLeadId] = useState<number | null>(null);
  const [submittedPhoneE164, setSubmittedPhoneE164] = useState("");
  const [conversionSent, setConversionSent] = useState(false);

  const phoneLocalNumber = useMemo(
    () => normalizeLocalPhone(selectedCountry.dial, phone),
    [selectedCountry, phone]
  );

  const phoneE164 = useMemo(() => {
    const countryCode = onlyDigits(selectedCountry.dial);

    return countryCode && phoneLocalNumber
      ? `+${countryCode}${phoneLocalNumber}`
      : "";
  }, [selectedCountry, phoneLocalNumber]);

  const openTelegram = () => {
    const tgWeb = `https://t.me/${BOT_USERNAME}`;
    const tgApp = `tg://resolve?domain=${BOT_USERNAME}`;
    const tgIntent = `intent://resolve?domain=${BOT_USERNAME}#Intent;scheme=tg;package=org.telegram.messenger;end`;

    if (isMobile()) {
      location.href = tgApp;

      setTimeout(() => {
        if (document.visibilityState === "hidden") return;

        const onAndroid = /Android/i.test(navigator.userAgent);

        if (onAndroid) {
          location.href = tgIntent;

          setTimeout(() => {
            if (document.visibilityState === "hidden") return;
            location.href = tgWeb;
          }, 450);
        } else {
          location.href = tgWeb;
        }
      }, 650);
    } else {
      window.open(tgWeb, "_blank", "noopener,noreferrer");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (saving || submitted) return;

    setError(null);
    const ageNum = Number(age || "0");

    if (!name.trim()) {
      return setError("ကျေးဇူးပြု၍ သင့်အမည်ကို ထည့်သွင်းပါ။");
    }

    if (!phoneE164) {
      return setError(
        "ကျေးဇူးပြု၍ Telegram ဖွင့်ထားသော ဖုန်းနံပါတ်ကို မှန်ကန်စွာ ထည့်သွင်းပါ။"
      );
    }

    if (!ageNum || ageNum < 23 || ageNum > 99) {
      return setError(
        "ကျေးဇူးပြု၍ အသက် ၂၃ နှစ်မှ ၉၉ နှစ်အတွင်း မှန်ကန်စွာ ထည့်သွင်းပါ။"
      );
    }

    const payload = {
      name: name.trim(),
      email: "",
      countryIso: selectedCountry.iso,
      dial: selectedCountry.dial,
      phone: phoneLocalNumber,
      phoneE164,
      gender,
      age: ageNum,
      note: null as string | null,
    };

    setSaving(true);

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await response
        .json()
        .catch(() => null)) as LeadApiResponse | null;

      if (!response.ok || !data?.ok) {
        throw new Error(
          data?.error || "လျှောက်လွှာပေးပို့မှု မအောင်မြင်ပါ။ ထပ်မံကြိုးစားကြည့်ပါ။"
        );
      }

      try {
        ttqTrack("SubmitApplication", {
          action: "application_saved",
        });
      } catch {
        // The application flow must continue even if TikTok tracking is unavailable.
      }

      setSubmittedIsNew(data.isNew === true);
      setSubmittedLeadId(typeof data.id === "number" ? data.id : null);
      setSubmittedPhoneE164(data.phone_e164 || phoneE164);
      setSubmitted(true);
      setSaving(false);
    } catch {
      setSaving(false);
      setError(
        "လျှောက်လွှာပေးပို့မှု မအောင်မြင်ပါ။ အင်တာနက်လိုင်းစစ်ဆေးပြီး ထပ်မံကြိုးစားကြည့်ပါ။"
      );
    }
  };

  const handleTelegramContinue = async () => {
    setError(null);

    if (!conversionSent) {
      const eventId =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `telegram-${Date.now()}-${Math.random().toString(36).slice(2)}`;

      if (submittedLeadId && submittedPhoneE164) {
        try {
          await fetch("/api/lead/continue", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              eventId,
              leadId: submittedLeadId,
              phoneE164: submittedPhoneE164,
              isNew: submittedIsNew,
            }),
            keepalive: true,
          });
        } catch {
          // Meta events and Telegram can still continue if DB event recording fails.
        }
      }

      try {
        fbqTrack("Lead", {
          action: "telegram_continue",
        });
      } catch {
        // Telegram can still open if the browser pixel event cannot be sent.
      }

      try {
        ttqTrack("Lead", {
          action: "telegram_continue",
        });
      } catch {
        // Telegram can still open if TikTok tracking is unavailable.
      }

      if (submittedIsNew) {
        try {
          fbqTrack("CompleteRegistration", {
            action: "unique_phone_telegram_continue",
          });
        } catch {
          // Telegram can still open if the browser pixel event cannot be sent.
        }

        try {
          ttqTrack("CompleteRegistration", {
            action: "unique_phone_telegram_continue",
          });
        } catch {
          // Telegram can still open if TikTok tracking is unavailable.
        }
      }

      setConversionSent(true);
    }

    if (isMobile()) {
      window.setTimeout(openTelegram, 180);
    } else {
      openTelegram();
    }
  };

  const fieldClass =
    "mt-1.5 w-full h-11 rounded-xl border border-sky-200/90 bg-white/80 px-3 text-slate-900 placeholder:text-slate-400 shadow-sm backdrop-blur-md transition focus:border-[#007aff] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--brand-ring)] disabled:cursor-not-allowed disabled:opacity-60 sm:h-12";

  return (
    <form id="apply" onSubmit={handleSubmit} className="mx-auto w-full max-w-3xl scroll-mt-20">
      <div className="rounded-2xl border border-white/90 bg-[var(--surface)] p-4 shadow-2xl shadow-sky-900/10 backdrop-blur-2xl sm:p-6">
        <div className="mb-4 rounded-xl border border-sky-200 bg-sky-50/80 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700 backdrop-blur-md sm:px-4 sm:py-3 sm:text-sm">
          ကျွန်ုပ်တို့၏ HR အဖွဲ့မှ ကိုက်ညီသော လျှောက်ထားသူများကို Telegram မှတစ်ဆင့် ဆက်သွယ်ပေးမည် ဖြစ်ပါသည်။ ထို့ကြောင့် သင့် Telegram အကောင့်နှင့် ချိတ်ဆက်ထားသော ဖုန်းနံပါတ်ကိုသာ ထည့်သွင်းပေးပါ။
        </div>

        <label className="block text-sm font-semibold text-slate-800">
          * အမည် (Name)
        </label>
        <input
          type="text"
          placeholder="သင့်အမည်အပြည့်အစုံကို ထည့်သွင်းပါ"
          value={name}
          disabled={submitted}
          onChange={(e) => setName(e.target.value)}
          className={fieldClass}
        />

        <label className="mt-4 block text-sm font-semibold text-slate-800">
          * Telegram ဖုန်းနံပါတ်
        </label>

        <div className="mt-1.5 grid grid-cols-[1.15fr_0.85fr] gap-2 sm:grid-cols-10 sm:gap-3">
          <select
            value={selectedCountry.iso}
            disabled={submitted}
            onChange={(e) =>
              setSelectedCountry(
                COUNTRIES.find((country) => country.iso === e.target.value) ||
                  COUNTRIES[0]
              )
            }
            className="h-11 min-w-0 rounded-xl border border-sky-200/90 bg-white/85 px-2.5 text-xs font-medium text-slate-900 shadow-sm backdrop-blur-md transition focus:border-[#007aff] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--brand-ring)] disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-4 sm:h-12 sm:px-3 sm:text-sm"
          >
            {COUNTRIES.map((country) => (
              <option key={country.iso} value={country.iso} className="bg-white text-slate-900">
                {country.flag} {country.name} · {country.dial}
              </option>
            ))}
          </select>

          <input
            type="tel"
            inputMode="numeric"
            placeholder="09xxxxxxxxx"
            value={phone}
            disabled={submitted}
            onChange={(e) => setPhone(e.target.value)}
            className="h-11 min-w-0 rounded-xl border border-sky-200/90 bg-white/80 px-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm backdrop-blur-md transition focus:border-[#007aff] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--brand-ring)] disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-6 sm:h-12 sm:px-3"
          />
        </div>

        <p className="mt-1.5 text-[11px] text-slate-600 sm:text-xs">
          Telegram အတွက် အသုံးပြုမည့် ဖုန်းနံပါတ်:&nbsp;
          <strong className="text-[#007aff]">{phoneE164 || "—"}</strong>
        </p>

        <label className="mt-4 block text-sm font-semibold text-slate-800">
          * ကျား / မ (Gender)
        </label>

        <div className="mt-2 flex flex-wrap items-center gap-5 text-sm text-slate-700">
          <label className="inline-flex items-center gap-2">
            <input
              type="radio"
              name="gender"
              checked={gender === "male"}
              disabled={submitted}
              onChange={() => setGender("male")}
              className="accent-[#007aff]"
            />
            <span>ကျား (Male)</span>
          </label>

          <label className="inline-flex items-center gap-2">
            <input
              type="radio"
              name="gender"
              checked={gender === "female"}
              disabled={submitted}
              onChange={() => setGender("female")}
              className="accent-[#007aff]"
            />
            <span>မ (Female)</span>
          </label>
        </div>

        <label className="mt-4 block text-sm font-semibold text-slate-800">
          * အသက် (Age)
        </label>

        <input
          type="number"
          min={23}
          max={99}
          placeholder="သင့်အသက်ကို ထည့်သွင်းပါ (ဥပမာ - 25)"
          value={age}
          disabled={submitted}
          onChange={(e) => setAge(e.target.value)}
          className={fieldClass}
        />

        {!submitted && (
          <div className="mt-5 flex justify-center">
            <button
              type="submit"
              disabled={saving}
              className="btn-primary min-w-[220px] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "ပေးပို့နေပါသည်…" : "လျှောက်လွှာ ပေးပို့မည်"}
            </button>
          </div>
        )}

        {error && (
          <p className="mt-4 rounded-lg border border-red-200 bg-red-50/90 px-3 py-2 text-sm text-red-700 backdrop-blur-md">
            {error}
          </p>
        )}

        {submitted && (
          <div
            id="apply-status"
            className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/85 p-4 backdrop-blur-xl sm:p-5"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#007aff]" />
              <div>
                <h3 className="m-0 text-base font-bold text-slate-900">
                  လျှောက်လွှာ ပေးပို့ခြင်း အောင်မြင်ပါသည်
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  သင့်အချက်အလက်များကို လက်ခံရရှိပြီး ဖြစ်ပါသည်။ အလုပ်လျှောက်ထားမှုကို ဆက်လက်လုပ်ဆောင်ရန် အောက်ပါခလုတ်ကို နှိပ်ပြီး Telegram သို့ ဝင်ရောက်ပါ။ သင့်ဖုန်းတွင် Telegram App ထည့်သွင်းထားရန် လိုအပ်ပါသည်။
                </p>
              </div>
            </div>

            <div className="mt-4 flex justify-center">
              <button
                type="button"
                onClick={handleTelegramContinue}
                className="btn-primary min-w-[250px] gap-2"
              >
                <Send className="h-4 w-4" />
                Telegram မှတစ်ဆင့် ဆက်လက်လျှောက်ထားမည်
              </button>
            </div>

            <p className="mt-3 text-center text-xs text-slate-500">
              အထက်ပါ ခလုတ်ကို နှိပ်မှသာ Telegram ပွင့်လာမည် ဖြစ်ပါသည်။
            </p>
          </div>
        )}
      </div>
    </form>
  );
}