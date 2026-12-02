import { PROJECTS } from "@/data/projects";
import { Hero } from "@/components/Hero";
import { EditorialStatement } from "@/components/EditorialStatement";
import { HorizontalWorksGallery } from "@/components/HorizontalWorksGallery";
import { PracticeSection } from "@/components/PracticeSection";

export default function HomePage() {
  const featuredWork = PROJECTS[0];

  return (
    <>
      <Hero featuredWork={featuredWork} />
      <EditorialStatement />
      <HorizontalWorksGallery />
      <PracticeSection />
    </>
  );
}
