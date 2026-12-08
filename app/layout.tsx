// app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import MetaPixel from "@/components/MetaPixel";
import TikTokPixel from "@/components/TikTokPixel";

export const metadata: Metadata = {
  title: "HirePro Myanmar | အချိန်ပိုင်းနှင့် အချိန်ပြည့် Online အလုပ်အကိုင်များ",

  description:
    "မြန်မာနိုင်ငံအတွင်း နေရာမရွေး အချိန်ညှိနှိုင်းလုပ်ကိုင်နိုင်သော Online အလုပ်အကိုင်အခွင့်အလမ်းများကို ရှာဖွေလိုက်ပါ။ အချိန်ပိုင်း (Part-Time) နှင့် အချိန်ပြည့် (Full-Time) အလုပ်များကို အခမဲ့ လျှောက်ထားနိုင်ပါသည်။",

  openGraph: {
    title: "HirePro Myanmar | အချိန်ပိုင်းနှင့် အချိန်ပြည့် Online အလုပ်အကိုင်များ",

    description:
      "မြန်မာနိုင်ငံအတွင်း နေရာမရွေး အချိန်ညှိနှိုင်းလုပ်ကိုင်နိုင်သော Online အလုပ်အကိုင်အခွင့်အလမ်းများကို ရှာဖွေလိုက်ပါ။",

    url: "https://www.intelhireprode.com/",

    siteName: "HirePro Myanmar",

    locale: "my_MM",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "HirePro Myanmar | အချိန်ပိုင်းနှင့် အချိန်ပြည့် Online အလုပ်အကိုင်များ",

    description:
      "မြန်မာနိုင်ငံအတွင်း နေရာမရွေး အချိန်ညှိနှိုင်းလုပ်ကိုင်နိုင်သော Online အလုပ်အကိုင်အခွင့်အလမ်းများကို ရှာဖွေလိုက်ပါ။",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="my">
      <body>
        <MetaPixel />
        <TikTokPixel />
        {children}
      </body>
    </html>
  );
}