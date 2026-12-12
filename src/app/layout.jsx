import { Inter, Geist } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["500", "600", "700", "800"],
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Inforisen | World's Best and Cheapest SMM Panel",
  description:
    "4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting at $0.01/1K. Orders begin in 1 minute.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${geist.variable}`}>
      <body className="bg-black text-[#F7F2F2] antialiased selection:bg-[#FF7324] selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
