import { Poppins, Montserrat } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
});

export const metadata = {
  title: "Lino Concrete | Calgary's Premier Concrete Solutions | 26 Years of Excellence",
  description: "Calgary's trusted concrete experts with 26 years of experience. Specializing in decorative concrete, stamped concrete, epoxy flooring, exposed aggregate, acid-stained floors, and professional concrete finishing services.",
  keywords: "concrete Calgary, stamped concrete, epoxy flooring, exposed aggregate, acid stained concrete, concrete finishing, decorative concrete, Calgary concrete contractors",
  authors: [{ name: "Lino Concrete" }],
  creator: "Lino Concrete",
  publisher: "Lino Concrete",
  openGraph: {
    title: "Lino Concrete | Calgary's Premier Concrete Solutions",
    description: "Calgary's trusted concrete experts with 26 years of experience in decorative concrete, stamped concrete, epoxy flooring, and more.",
    url: "https://linoconcrete.ca",
    siteName: "Lino Concrete",
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lino Concrete | Calgary's Premier Concrete Solutions",
    description: "Calgary's trusted concrete experts with 26 years of experience in decorative concrete, stamped concrete, epoxy flooring, and more.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${poppins.variable} ${montserrat.variable} font-sans antialiased`}
        style={{ fontFamily: "var(--font-poppins), sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
