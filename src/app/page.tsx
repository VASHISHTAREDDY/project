import { CollageHero } from "@/components/CollageHero";
import { EditorialStatement } from "@/components/EditorialStatement";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { PracticeSection } from "@/components/PracticeSection";

export default function HomePage() {
  return (
    <>
      <CollageHero />
      <EditorialStatement />
      <ProjectShowcase />
      <PracticeSection />
    </>
  );
}
