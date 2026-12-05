import type { Metadata } from "next";
import { Cormorant_Garamond, Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { STUDIO_CONFIG } from "@/config/studio";
import { SmoothScroll } from "@/components/SmoothScroll";
import { SpatialMorphProvider } from "@/components/SpatialMorph";
import { CommissionProvider } from "@/components/CommissionDrawer";
import { AmbientLightShader } from "@/components/AmbientLightShader";
import { LiquidCursor } from "@/components/LiquidCursor";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["300"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${STUDIO_CONFIG.name} — ${STUDIO_CONFIG.tagline}`,
    template: `%s · ${STUDIO_CONFIG.name}`,
  },
  description: STUDIO_CONFIG.editorialStatement,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${newsreader.variable} ${jakarta.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#F4F1EA] text-[#181715] antialiased">
        <SmoothScroll>
          <SpatialMorphProvider>
            <CommissionProvider>
              <AmbientLightShader />
              <LiquidCursor />
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </CommissionProvider>
          </SpatialMorphProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
