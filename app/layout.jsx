import "./globals.css";
import { Montserrat } from "next/font/google";
import { SITE } from "@/lib/data";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Enhancements from "@/components/Enhancements";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://revocares.com"),
  title: {
    default: "Revocare | Medical Billing & Revenue Cycle Management",
    template: "%s | Revocare",
  },
  description: SITE.tagline,
  icons: { icon: "/favi.png", apple: "/favi.png" },
  openGraph: {
    title: "Revocare | Medical Billing & Revenue Cycle Management",
    description: SITE.tagline,
    url: "https://revocares.com",
    siteName: "Revocare",
    type: "website",
  },
};

export const viewport = { themeColor: "#16365c" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body>
        <TopBar />
        <Header />
        <main>{children}</main>
        <Footer />
        <Enhancements />
      </body>
    </html>
  );
}
