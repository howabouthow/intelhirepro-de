// app/page.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Rocket,
  Star,
  Globe2,
  CheckCircle,
  Smartphone,
  Monitor,
  IdCard,
  Users,
  Lightbulb,
  ChevronDown,
} from "lucide-react";
import ApplicationForm from "./components/ApplicationForm";

const categories = [
  { name: "Design", icon: <Star className="h-5 w-5" aria-hidden /> },
  { name: "Marketing", icon: <Rocket className="h-5 w-5" aria-hidden /> },
  { name: "Operations", icon: <Globe2 className="h-5 w-5" aria-hidden /> },
  {
    name: "Customer Service",
    icon: <ShieldCheck className="h-5 w-5" aria-hidden />,
  },
  { name: "Sales (အရောင်းပိုင်း)", icon: <Star className="h-5 w-5" aria-hidden /> },
  { name: "Content", icon: <Star className="h-5 w-5" aria-hidden /> },
];

export default function Page() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden text-[var(--text)]">
      {/* Ambient floating light orbs behind the frosted glass */}
      <div
        aria-hidden
        className="pointer-events-none fixed -left-24 top-20 -z-10 h-72 w-72 animate-pulse rounded-full bg-sky-500/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed -right-24 top-1/3 -z-10 h-80 w-80 animate-pulse rounded-full bg-blue-600/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed bottom-10 left-1/3 -z-10 h-72 w-72 animate-pulse rounded-full bg-cyan-400/15 blur-3xl"
      />

      <div className="border-b border-sky-300/15 bg-sky-950/50 px-3 py-1.5 text-center text-[11px] leading-snug text-sky-100 backdrop-blur-md sm:text-xs">
        <span className="font-semibold text-sky-400">အသစ်:</span>{" "}
        အချိန်ညှိနှိုင်း လုပ်ကိုင်နိုင်သော Online အလုပ်အကိုင်များ – လျှောက်လွှာကြေး လုံးဝပေးရန်မလိုပါ။
      </div>

      <header className="sticky top-0 z-30 border-b border-sky-300/15 bg-[#060d20]/70 backdrop-blur-2xl">
        <div className="container-page flex h-14 items-center justify-between gap-3 sm:h-16">
          <div className="flex items-center gap-2.5">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-[#38bdf8] to-[#0a84ff] font-black text-white shadow-lg shadow-sky-500/30 sm:h-9 sm:w-9 sm:rounded-xl">
              HP
            </div>
            <span className="font-semibold tracking-tight text-white">HirePro</span>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#how" className="nav-link">
              လုပ်ငန်းစဉ်
            </a>
            <a href="#jobs" className="nav-link">
              အလုပ်အကိုင်များ
            </a>
            <a href="#req" className="nav-link">
              လိုအပ်ချက်များ
            </a>
            <a href="#faq" className="nav-link">
              အမေးများသောမေးခွန်းများ
            </a>
          </nav>

          <Link href="#apply" className="btn-primary whitespace-nowrap px-4 py-2.5 text-sm sm:px-5">
            ယခုပဲ လျှောက်ထားမည်
          </Link>
        </div>
      </header>

      <main>
        <section className="border-b border-sky-300/10 bg-[radial-gradient(circle_at_top_right,_rgba(56,189,248,0.16),_transparent_42%)]">
          <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6 sm:py-7 md:py-8">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1 text-[11px] font-medium text-sky-200 backdrop-blur-md sm:text-xs">
              <span aria-hidden>🇲🇲</span>
              Myanmar
            </div>

            <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
              ယခုပဲ <span className="bg-gradient-to-r from-sky-300 to-blue-500 bg-clip-text text-transparent">စတင်လိုက်ပါ</span>
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:mt-3 sm:text-base md:text-lg">
              နေရာမရွေး အချိန်ညှိနှိုင်းပြီး လွတ်လပ်စွာ လုပ်ကိုင်နိုင်ပါပြီ။ သင့်နေ့စဉ်အချိန်ဇယားနှင့် ကိုက်ညီမည့် Online အလုပ်အကိုင်အခွင့်အလမ်းများကို ယခုပဲ ရှာဖွေလိုက်ပါ။
            </p>

            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-300 sm:mt-4 sm:text-sm">
              <HeroPoint text="လျှောက်လွှာကြေး လုံးဝ (လုံးဝ) မရှိပါ" />
              <HeroPoint text="လျှောက်ထားမှု လုပ်ငန်းစဉ် ရိုးရှင်းလွယ်ကူခြင်း" />
              <HeroPoint text="အချိန်ညှိနှိုင်း လုပ်ကိုင်နိုင်ခြင်း" />
            </div>
          </div>
        </section>

        <section className="container-page py-4 sm:py-6">
          <ApplicationForm />
        </section>

        <section id="how" className="section-compact border-t border-sky-300/10">
          <div className="container-page">
            <SectionHeading
              eyebrow="လုပ်ငန်းကဏ္ဍများ"
              title="ကဏ္ဍအလိုက် အလုပ်အကိုင်များ ရှာဖွေရန်"
              description="မတူညီသော နယ်ပယ်အသီးသီးမှ အချိန်ညှိနှိုင်း လုပ်ကိုင်နိုင်သည့် Online အလုပ်အခွင့်အလမ်းများကို လေ့လာကြည့်ပါ။"
            />

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {categories.map((category) => (
                <div
                  key={category.name}
                  className="card-like flex items-center gap-2.5 px-3 py-3.5 transition hover:-translate-y-0.5 hover:border-sky-400/40 hover:bg-sky-900/30"
                >
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-sky-400/20 bg-sky-500/15 text-sky-400">
                    {category.icon}
                  </div>
                  <span className="text-sm font-medium text-slate-100">
                    {category.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="jobs" className="section-compact bg-[var(--surface-soft)] backdrop-blur-sm">
          <div className="container-page">
            <SectionHeading
              eyebrow="အလုပ်အကိုင် အမျိုးအစားများ"
              title="အချိန်ပြည့် (Full-Time) နှင့် အချိန်ပိုင်း (Part-Time) အခွင့်အလမ်းများ"
              description="သင့်အားလပ်ချိန်နှင့် အကိုက်ညီဆုံးဖြစ်မည့် အလုပ်ပုံစံကို နှိုင်းယှဉ်ရွေးချယ်နိုင်ပါသည်။"
            />

            <div className="mt-5 grid gap-4 lg:grid-cols-3">
              <Card title="အချိန်ပိုင်း (Part-Time)">
                <ul className="space-y-2.5 text-sm leading-relaxed text-slate-300">
                  <li>
                    လုပ်ငန်းအမျိုးအစားနှင့် အလုပ်ပမာဏအပေါ် မူတည်၍ တစ်ရက်လျှင်{" "}
                    <strong className="text-white">35,000 MMK - 90,000 MMK</strong> ခန့် ရရှိနိုင်ပါသည်
                  </li>
                  <li>
                    အချိန်ပိုင်းလုပ်ကိုင်သူများသည် တစ်လလျှင်{" "}
                    <strong className="text-white">750,000 - 1,200,000 MMK</strong> ခန့် ဝင်ငွေရရှိနိုင်ပါသည်
                  </li>
                  <li>ရရှိနိုင်သော Task များအပေါ် မူတည်၍ အလုပ်ချိန်ကို ညှိနှိုင်းနိုင်ခြင်း</li>
                  <li>Smartphone ဖြင့် Online မှတစ်ဆင့် အလွယ်တကူ လုပ်ဆောင်နိုင်ခြင်း</li>
                  <li>အခြေခံ Digital နှင့် ဖုန်းအသုံးပြုတတ်မှုရှိပါက ပိုမိုအဆင်ပြေခြင်း</li>
                  <li>မိမိအိမ်မှနေ၍ သက်သောင့်သက်သာ လုပ်ကိုင်နိုင်ခြင်း</li>
                </ul>
              </Card>

              <Card title="အချိန်ပြည့် (Full-Time)">
                <ul className="space-y-2.5 text-sm leading-relaxed text-slate-300">
                  <li>
                    အချိန်ပြည့်လုပ်ကိုင်သူများသည် တစ်လလျှင်{" "}
                    <strong className="text-white">1,560,000 MMK - 1,800,000 MMK</strong> ခန့် ဝင်ငွေရရှိနိုင်ပါသည်
                  </li>
                  <li>
                    လုပ်ငန်းအမျိုးအစားနှင့် အလုပ်ပမာဏအပေါ် မူတည်၍ တစ်ရက်လျှင်{" "}
                    <strong className="text-white">53,000 MMK</strong> အထိ ရရှိနိုင်ပါသည်
                  </li>
                  <li>လုပ်ငန်းအပေါ် မူတည်၍ အလုပ်ချိန်ကို စနစ်တကျ ညှိနှိုင်းနိုင်ခြင်း</li>
                  <li>Online Task များကို Smartphone ဖြင့် လုပ်ဆောင်နိုင်ခြင်း</li>
                  <li>အခြေခံ Digital နှင့် ဖုန်းအသုံးပြုတတ်မှုရှိပါက ပိုမိုအဆင်ပြေခြင်း</li>
                  <li>မိမိအိမ်မှနေ၍ အဆင်ပြေချောမွေ့စွာ လုပ်ကိုင်နိုင်ခြင်း</li>
                </ul>
              </Card>

              <Card title="ထပ်ဆောင်း အကျိုးခံစားခွင့်များ">
                <ul className="space-y-3 text-sm leading-relaxed text-slate-300">
                  <li>
                    <strong className="text-white">လွတ်လပ်စွာ ရွေးချယ်နိုင်မှု:</strong> မိမိ၏ အားလပ်ချိန်နှင့် ကိုက်ညီသော Task များကို စိတ်ကြိုက်ရွေးချယ် လုပ်ကိုင်နိုင်ပါသည်။
                  </li>
                  <li>
                    <strong className="text-white">ရေရှည်အခွင့်အလမ်းများ:</strong> ပုံမှန်ပါဝင်လုပ်ဆောင်ခြင်းဖြင့် ပိုမိုကောင်းမွန်သော Task အသစ်များကို ဆက်လက်ရရှိနိုင်ပါသည်။
                  </li>
                  <li>
                    <strong className="text-white">အထူးအစီအစဉ်များ:</strong> အရည်အချင်းနှင့် အချိန်ပေးနိုင်မှုအပေါ် မူတည်၍ အထူးပရိုဂရမ်များနှင့် အခွင့်အလမ်းများ ရရှိနိုင်ပါသည်။
                  </li>
                </ul>
              </Card>
            </div>
          </div>
        </section>

        <section className="section-compact">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="overflow-hidden rounded-2xl border border-sky-400/25 bg-gradient-to-br from-sky-900/40 via-[#0d1c3d]/60 to-[#071126]/70 p-6 shadow-2xl shadow-sky-950/50 backdrop-blur-xl sm:p-7">
              <p className="text-sm font-semibold text-sky-400">
                သင့်အတွက် အသင့်တော်ဆုံး အလုပ်အကိုင်ကို ရှာဖွေပါ
              </p>
              <h3 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                အိမ်မှနေ၍ အလုပ်လုပ်ကိုင်ခြင်း (Work From Home)
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                အချိန်ညှိနှိုင်း လုပ်ကိုင်နိုင်သော အခွင့်အလမ်းများကို အသုံးချပြီး မိမိအချိန်ကို စနစ်တကျ စီမံခန့်ခွဲကာ Online မှတစ်ဆင့် ဝင်ငွေရှာဖွေလိုက်ပါ။
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <Stat number="183.2K+" label="လျှောက်ထားသူများ" />
                <Stat number="12,500+" label="လုပ်ငန်းတာဝန်များ" />
                <Stat number="300+" label="အဖွဲ့ဝင်များ" />
                <Stat number="4.81" label="စိတ်ကျေနပ်မှုနှုန်း" />
              </div>
            </div>
          </div>
        </section>

        <section id="req" className="section-compact border-y border-sky-300/10 bg-[var(--surface-soft)] backdrop-blur-sm">
          <div className="container-page">
            <SectionHeading
              eyebrow="လိုအပ်ချက်များ"
              title="လျှောက်ထားရန် လိုအပ်သည့် အချက်များ"
              description="စတင်လုပ်ကိုင်နိုင်ရန် အဓိကလိုအပ်ချက်များကို အကျဉ်းချုပ် ဖော်ပြထားပါသည်။"
            />

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <Req
                icon={<Smartphone className="h-5 w-5" />}
                text="Smartphone ဖြင့် အချိန်ညှိနှိုင်း Online အလုပ်လုပ်နိုင်ခြင်း"
              />
              <Req
                icon={<Monitor className="h-5 w-5" />}
                text="Smartphone နှင့် အင်တာနက်လိုင်း ကောင်းမွန်စွာ ရှိရန်လိုအပ်ခြင်း"
              />
              <Req
                icon={<IdCard className="h-5 w-5" />}
                text="လျှောက်ထားသူသည် အနည်းဆုံး အသက် ၂၃ နှစ် ပြည့်ပြီးသူ ဖြစ်ရမည်"
              />
              <Req
                icon={<Users className="h-5 w-5" />}
                text="သတ်မှတ်ချက်နှင့် ကိုက်ညီသူ မည်သူမဆို လျှောက်ထားနိုင်ခြင်း"
              />
              <Req
                icon={<Lightbulb className="h-5 w-5" />}
                text="အခြေခံ Digital နှင့် Social Media အသုံးပြုတတ်မှုရှိပါက ပိုကောင်းပါသည်"
              />
            </div>
          </div>
        </section>

        <section id="why" className="section-compact">
          <div className="container-page grid gap-4 lg:grid-cols-3">
            {[
              {
                icon: <ShieldCheck className="h-5 w-5" />,
                title: "စနစ်ကျသော လျှောက်ထားမှုပုံစံ",
                desc: "သင့်လျှောက်လွှာကို လျင်မြန်စွာ လက်ခံစစ်ဆေးပေးသည့် ရိုးရှင်းသော လုပ်ငန်းစဉ်ဖြစ်ပါသည်။",
              },
              {
                icon: <Rocket className="h-5 w-5" />,
                title: "အလွယ်တကူ စတင်နိုင်ခြင်း",
                desc: "လျှောက်ထားပြီးနောက် ကိုက်ညီသူများထံသို့ လုပ်ကိုင်နိုင်မည့် အချက်အလက်များကို အသေးစိတ် ပေးပို့ပေးပါသည်။",
              },
              {
                icon: <Star className="h-5 w-5" />,
                title: "လွတ်လပ်သော အခွင့်အလမ်းများ",
                desc: "သင့်အရည်အချင်းနှင့် အချိန်ပေးနိုင်မှုအပေါ် မူတည်၍ သင့်တော်သော အလုပ်များကို ရွေးချယ်နိုင်ပါသည်။",
              },
            ].map((feature) => (
              <div key={feature.title} className="card-like p-5">
                <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl border border-sky-400/20 bg-sky-500/15 text-sky-400">
                  {feature.icon}
                </div>
                <p className="font-semibold text-white">{feature.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <FAQSection />

        <section className="border-t border-sky-300/15 bg-sky-950/40 py-9 backdrop-blur-xl sm:py-10">
          <div className="container-page flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
            <div>
              <h3 className="m-0 text-2xl font-semibold text-white">
                ယခုပဲ လျှောက်ထားရန် အဆင်သင့်ဖြစ်ပြီလား?
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">
                အထက်ပါ လျှောက်လွှာပုံစံကို ဖြည့်သွင်းပါ။ အချက်အလက်များ ပေးပို့ပြီးပါက Telegram မှတစ်ဆင့် တိုက်ရိုက်ဆက်လက် ဆက်သွယ်လျှောက်ထားနိုင်ပါသည်။
              </p>
            </div>

            <Link href="#apply" className="btn-primary whitespace-nowrap px-6">
              ယခုပဲ လျှောက်ထားမည်
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-sky-300/10 bg-[#030712]/85 py-8 backdrop-blur-xl">
        <div className="container-page grid gap-7 text-sm text-slate-400 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#38bdf8] to-[#0a84ff] font-black text-white">
              HP
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              HirePro သည် နေရာမရွေး အချိန်ညှိနှိုင်း လုပ်ကိုင်နိုင်သော Online အလုပ်အကိုင် အခွင့်အလမ်းများကို ချိတ်ဆက်ရှာဖွေပေးနေပါသည်။
            </p>
          </div>

          <Column title="ကုမ္ပဏီအကြောင်း" items={["ကျွန်ုပ်တို့အကြောင်း", "အလုပ်အကိုင်များ", "ဆောင်းပါးများ"]} />
          <Column title="အကူအညီ" items={["အကူအညီစင်တာ", "လုံခြုံရေး", "ဆက်သွယ်ရန်"]} />
          <Column
            title="စည်းမျဉ်းစည်းကမ်းများ"
            items={["အသုံးပြုမှုစည်းကမ်း", "ကိုယ်ရေးအချက်အလက်မူဝါဒ", "Cookies"]}
          />
        </div>

        <div className="mt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} HirePro, Inc. မူပိုင်ခွင့်အားလုံး လက်ဝယ်ရှိသည်။
        </div>
      </footer>
    </div>
  );
}

function HeroPoint({ text }: { text: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <CheckCircle className="h-4 w-4 text-sky-400" />
      {text}
    </span>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-400">
        {eyebrow}
      </p>
      <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
        {description}
      </p>
    </div>
  );
}

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="card-like p-5">
      <p className="mb-3 text-base font-bold text-sky-400">{title}</p>
      {children}
    </div>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div className="rounded-xl border border-sky-300/15 bg-white/5 p-3 backdrop-blur-md">
      <div className="text-xl font-semibold text-white sm:text-2xl">{number}</div>
      <div className="mt-1 text-[10px] tracking-widest text-slate-300">
        {label}
      </div>
    </div>
  );
}

function Req({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="card-like flex items-center gap-3 p-4">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-sky-400/20 bg-sky-500/15 text-sky-400">
        {icon}
      </div>
      <p className="text-sm leading-snug text-slate-200">{text}</p>
    </div>
  );
}

function Column({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="mb-2 font-semibold text-slate-100">{title}</p>
      <ul className="space-y-1.5">
        {items.map((item) => (
          <li key={item}>
            <a className="footer-link" href="#">
              {item}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FAQSection() {
  const items = [
    {
      q: "မည်သူတွေ လျှောက်ထားနိုင်ပါသလဲ?",
      a: "အသက် ၂၃ နှစ်နှင့်အထက် ဖြစ်ပြီး Smartphone နှင့် အင်တာနက်အသုံးပြုနိုင်သူ မည်သူမဆို လျှောက်ထားနိုင်ပါသည်။",
    },
    {
      q: "အိမ်မှနေ၍ Online ဖြင့် လုပ်ကိုင်ရမှာလား?",
      a: "ဟုတ်ကဲ့ပါ။ အင်တာနက်လိုင်း ကောင်းမွန်သော မည်သည့်နေရာမှမဆို Online မှတစ်ဆင့် အလုပ်တာဝန်များကို လုပ်ဆောင်နိုင်ပါသည်။",
    },
    {
      q: "ဘယ်လို လျှောက်ထားရမလဲ?",
      a: "စာမျက်နှာပေါ်ရှိ လျှောက်လွှာပုံစံကို ဖြည့်သွင်းပြီး ပေးပို့လိုက်ပါ။ ပေးပို့ပြီးပါက Telegram မှတစ်ဆင့် ဆက်လက်လျှောက်ထားရန် ခလုတ်ပေါ်လာပါမည်။",
    },
    {
      q: "လျှောက်ထားပြီးနောက် ဘာဆက်ဖြစ်မလဲ?",
      a: "သင့်အချက်အလက်များကို လက်ခံစစ်ဆေးပြီးနောက် ကိုက်ညီသူများထံသို့ လုပ်ကိုင်နိုင်မည့် အလုပ်အကိုင် အသေးစိတ်အချက်အလက်များကို ဆက်လက်ပေးပို့ပေးပါမည်။",
    },
    {
      q: "အလုပ်ချိန်တွေက ဘယ်လိုရှိပါသလဲ?",
      a: "အလုပ်ချိန်များသည် သင်ရွေးချယ်သော အလုပ်အမျိုးအစား (အချိန်ပိုင်း သို့မဟုတ် အချိန်ပြည့်) နှင့် ရရှိနိုင်သော Task များအပေါ် မူတည်၍ ညှိနှိုင်းလုပ်ကိုင်နိုင်ပါသည်။",
    },
  ];

  return (
    <section id="faq" className="section-compact border-t border-sky-300/10 bg-[var(--surface-soft)] backdrop-blur-sm">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="FAQ"
          title="အမေးများသော မေးခွန်းများ"
          description="အလုပ်လျှောက်ထားခြင်းနှင့် ပတ်သက်၍ သိလိုသည်များကို ဖြေကြားပေးထားပါသည်။"
        />

        <div className="mt-5 space-y-2.5">
          {items.map((item, index) => (
            <FAQItem key={index} q={item.q} a={item.a} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`overflow-hidden rounded-xl border bg-[var(--surface)] backdrop-blur-xl transition ${
        open ? "border-sky-400/45" : "border-sky-300/15"
      }`}
    >
      <button
        type="button"
        className="flex w-full items-center justify-between gap-4 p-4 text-left"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="font-semibold text-slate-100">{q}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-sky-400 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="border-t border-sky-300/10 px-4 pb-4 pt-3 text-sm leading-relaxed text-slate-300">
          {a}
        </div>
      )}
    </div>
  );
}