import { Fraunces, Plus_Jakarta_Sans, Noto_Sans_Devanagari, Noto_Serif_Devanagari } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import { LangProvider } from "@/components/LangProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollFx from "@/components/ScrollFx";
import Loader from "@/components/Loader";
import Makhana3D from "@/components/Makhana3D";
import { site } from "@/lib/site";
import { getLang } from "@/lib/lang";
import { htmlLang } from "@/lib/i18n";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
// Devanagari fonts sit behind the Latin ones in the font stacks; the browser only
// downloads them when Hindi text is on the page, so English visitors pay nothing.
const devaSans = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-deva-sans", display: "swap", preload: false });
const devaSerif = Noto_Serif_Devanagari({ subsets: ["devanagari"], variable: "--font-deva-serif", display: "swap", preload: false });

export async function generateMetadata() {
  const lang = await getLang();
  const hi = lang === "hi";
  const title = hi ? `${site.name} | मिथिला, बिहार का फूल मखाना` : `${site.name} | Phool makhana from Mithila, Bihar`;
  const description = hi
    ? "मिथिला, बिहार से सीधे खेत का फूल मखाना। कच्चे ग्रेड, भुने फ्लेवर, किचन पैक और थोक सप्लाई, ताज़ा पैक करके पूरे भारत में डिलीवरी।"
    : site.description;
  return {
    metadataBase: new URL(site.url),
    title: { default: title, template: `%s | ${site.name}` },
    description,
    openGraph: { title, description, type: "website", locale: hi ? "hi_IN" : "en_IN" },
  };
}

export const viewport = {
  themeColor: "#050b09",
};

export default async function RootLayout({ children }) {
  const lang = await getLang();
  return (
    <html
      lang={htmlLang(lang)}
      data-lang={lang}
      className={`${fraunces.variable} ${jakarta.variable} ${devaSans.variable} ${devaSerif.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <LangProvider lang={lang}>
          <CartProvider>
            <Loader />
            <Makhana3D />
            <ScrollFx />
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </CartProvider>
        </LangProvider>
      </body>
    </html>
  );
}
