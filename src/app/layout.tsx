import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Newsreader,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { STUDIO_CONFIG } from "@/config/studio";
import { SmoothScroll } from "@/components/SmoothScroll";
import { PageCurtainProvider } from "@/components/PageCurtain";
import { CommissionProvider } from "@/components/CommissionDrawer";
import { PortfolioViewProvider } from "@/components/PortfolioViewContext";
import { ArchitecturalPreloader } from "@/components/ArchitecturalPreloader";
import { CustomCursor } from "@/components/CustomCursor";
import { KeyboardNavigator } from "@/components/KeyboardNavigator";
import { SpatialAudioToggle } from "@/components/SpatialAudioToggle";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["300", "400"],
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

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${STUDIO_CONFIG.name} — ${STUDIO_CONFIG.tagline}`,
    template: `%s · ${STUDIO_CONFIG.name}`,
  },
  description: STUDIO_CONFIG.editorialSubtitle,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${newsreader.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#F3F0EA] text-[#161514] antialiased">
        <SmoothScroll>
          <PortfolioViewProvider>
            <PageCurtainProvider>
              <CommissionProvider>
                <ArchitecturalPreloader />
                <CustomCursor />
                <KeyboardNavigator />
                <Navbar />
                <main className="flex-1">{children}</main>
                <SpatialAudioToggle />
                <Footer />
              </CommissionProvider>
            </PageCurtainProvider>
          </PortfolioViewProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
