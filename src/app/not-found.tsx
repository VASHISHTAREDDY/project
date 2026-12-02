import { ArchitecturalLink } from "@/components/PageCurtain";
import { STUDIO_CONFIG } from "@/config/studio";

export default function NotFound() {
  return (
    <section className="min-h-[82vh] bg-[#F5F2EB] text-[#121110] flex items-center pt-[76px]">
      <div className="max-w-[1680px] w-full mx-auto px-6 sm:px-10 md:px-14 lg:px-20 py-24">
        <div className="max-w-2xl space-y-8">
          <span className="font-whisper text-[#9C8265] block">404</span>
          <h1 className="font-cinema text-5xl sm:text-7xl text-[#121110]">
            This architectural work could not be found.
          </h1>
          <p className="font-literary text-base sm:text-lg text-[#6C665E]">
            Return to the selected works of {STUDIO_CONFIG.name} to continue exploring.
          </p>
          <div>
            <ArchitecturalLink
              href="/#works"
              curtainLabel="Selected Works"
              className="inline-block px-7 py-4 bg-[#0E0D0C] text-[#F5F2EB] font-whisper hover:bg-[#9C8265] transition-colors"
            >
              RETURN TO SELECTED WORKS
            </ArchitecturalLink>
          </div>
        </div>
      </div>
    </section>
  );
}
