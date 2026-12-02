import { PROJECTS } from "@/data/projects";
import { Hero } from "@/components/Hero";
import { Manifesto } from "@/components/Manifesto";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { SpatialCompareSlider } from "@/components/SpatialCompareSlider";
import { MaterialPaletteInspector } from "@/components/MaterialPaletteInspector";
import { AtelierSection } from "@/components/AtelierSection";

export default function HomePage() {
  const featuredProject =
    PROJECTS.find((project) => project.featuredInHero) ?? PROJECTS[0];

  return (
    <>
      <Hero featuredProject={featuredProject} />
      <Manifesto />
      <ProjectShowcase />

      {/* Architectural Craft & Elevation-to-Reality Spotlight */}
      <section
        aria-label="Blueprint to reality spatial study"
        className="bg-[#E7E2D8] text-[#161514] py-24 md:py-32 border-t border-[var(--hairline)]"
      >
        <div className="max-w-[1600px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 space-y-8">
          <span className="font-meta text-[#625D55] block">
            03 / ARCHITECTURAL AUTHORSHIP
          </span>
          <SpatialCompareSlider project={featuredProject} />
        </div>
      </section>

      <MaterialPaletteInspector />
      <AtelierSection />
    </>
  );
}
