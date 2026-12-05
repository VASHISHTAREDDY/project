import Link from "next/link";
import { STUDIO_CONFIG } from "@/config/studio";

export default function NotFound() {
  return (
    <section className="min-h-[82vh] bg-[#F4F1EA] text-[#181715] flex items-center pt-[76px]">
      <div className="max-w-[1680px] w-full mx-auto px-6 sm:px-10 md:px-14 lg:px-20 py-24">
        <div className="max-w-2xl space-y-8">
          <span className="font-whisper text-[#8A7254] block">404</span>
          <h1 className="font-cinema text-5xl sm:text-7xl text-[#181715]">
            This spatial work could not be found.
          </h1>
          <p className="font-literary text-base sm:text-lg text-[#666159]">
            Return to the selected works of {STUDIO_CONFIG.name} to continue exploring.
          </p>
          <div>
            <Link
              href="/#works"
              className="inline-block px-7 py-4 bg-[#121110] text-[#F4F1EA] font-whisper hover:bg-[#8A7254] transition-colors"
            >
              RETURN TO SELECTED WORKS
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
