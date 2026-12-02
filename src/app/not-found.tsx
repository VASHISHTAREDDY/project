import { ArchitecturalLink } from "@/components/PageCurtain";
import { STUDIO_CONFIG } from "@/config/studio";

export default function NotFound() {
  return (
    <section className="min-h-[82vh] bg-[#F3F0EA] text-[#161514] flex items-center pt-[76px]">
      <div className="max-w-[1600px] w-full mx-auto px-6 sm:px-8 md:px-12 lg:px-16 py-24 border-t border-[var(--hairline)]">
        <div className="max-w-2xl space-y-6">
          <span className="font-ledger text-[#7A6A53] block">ARCHIVE 404</span>
          <h1 className="font-editorial text-5xl sm:text-6xl text-[#161514]">
            This spatial monograph does not exist in the studio ledger.
          </h1>
          <p className="font-prose text-base text-[#625D55]">
            Return to the selected exhibition of {STUDIO_CONFIG.name} to inspect documented
            commissions.
          </p>
          <div className="pt-4">
            <ArchitecturalLink
              href="/#works"
              curtainLabel="SELECTED WORKS"
              className="inline-block px-7 py-4 bg-[#141312] text-[#F3F0EA] font-meta hover:bg-[#7A6A53] transition-colors"
            >
              RETURN TO SELECTED WORKS
            </ArchitecturalLink>
          </div>
        </div>
      </div>
    </section>
  );
}
