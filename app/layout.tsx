import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  title: "Avishi Agrawal — Backend / ML / AI Engineer",
  description: "Avishi Agrawal — Backend, ML & AI Engineer. B.Tech at IIIT Dharwad (CGPA 9.52). Summer Research Intern at IIT Madras. Building scalable systems and intelligent pipelines.",
  keywords: ["Avishi Agrawal", "Backend Engineer", "ML Engineer", "AI Engineer", "MLOps", "Deep Learning", "IIIT Dharwad", "IIT Madras", "Portfolio"],
  authors: [{ name: "Avishi Agrawal" }],
  openGraph: {
    title: "Avishi Agrawal — Backend / ML / AI Engineer",
    description: "Backend, ML, DL & MLOps engineer. IIIT Dharwad. Currently researching at IIT Madras.",
    type: "website",
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90' font-family='monospace' fill='%2300ffaa'%3Ea%3C/text%3E%3C/svg%3E",
  },
};

// No-flash theme script (runs before paint)
const themeScript = `
  (function() {
    try {
      var stored = localStorage.getItem('theme');
      var theme = stored || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
      document.documentElement.setAttribute('data-theme', theme);
    } catch(e) {}
  })();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} ${serif.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <div className="bg-fx">
          {/* Nebula clouds */}
          <div className="bg-orb bg-orb-1" />
          <div className="bg-orb bg-orb-2" />
          <div className="bg-orb bg-orb-3" />

          {/* Star layers (the dots & motion) */}
          <div className="stars-layer stars-1" />
          <div className="stars-layer stars-2" />
          <div className="stars-layer stars-3" />

        </div>
        {children}
      </body>
    </html>
  );
}
