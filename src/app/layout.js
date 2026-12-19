import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Akhil Vinnakota | Product Manager | AI, Travel Tech, Fintech & Supply",
  description:
    "Portfolio of Akhil Vinnakota, Product Manager at Paytm focused on AI, travel tech, fintech, supply onboarding, and post-booking experiences. Solo Founder of Promptune and MBA candidate.",
  keywords: [
    "Akhil Vinnakota",
    "Product Manager",
    "Paytm",
    "AI",
    "Travel Tech",
    "Fintech",
    "Supply",
    "Promptune",
    "Amadeus",
    "MBA",
    "GenAI",
    "Portfolio",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
