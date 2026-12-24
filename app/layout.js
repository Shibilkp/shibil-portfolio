import localFont from "next/font/local";
import { me, siteUrl } from "@/data/site";
import "./globals.css";

const onest = localFont({ src: "../public/fonts/onest.woff2", weight: "100 900", variable: "--font-onest", display: "swap" });
const fraunces = localFont({
  src: "../public/fonts/fraunces-italic.woff2",
  weight: "100 900",
  style: "italic",
  variable: "--font-fraunces",
  display: "swap",
});
const kufi = localFont({
  src: "../public/fonts/kufi-arabic.woff2",
  weight: "100 900",
  variable: "--font-kufi",
  display: "swap",
  preload: false,
});

const title = `${me.name}, ${me.role}`;

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: me.intro,
  alternates: { canonical: "/" },
  openGraph: { title, description: me.intro, url: "/", siteName: me.name, type: "website" },
  twitter: { card: "summary_large_image", title, description: me.intro },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Runs before the first paint, so the page never flashes the wrong theme.
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}
if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
document.documentElement.dataset.theme=t;document.documentElement.classList.add("js")})()`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${onest.variable} ${fraunces.variable} ${kufi.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
