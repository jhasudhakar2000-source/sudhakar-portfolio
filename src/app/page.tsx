import { AboutSection } from "@/sections/about-section";
import { AIFilmsSection } from "@/sections/ai-films-section";
import { ContactSection } from "@/sections/contact-section";
import { CutOfWorkSection } from "@/sections/cut-of-work-section";
import { HeroSection } from "@/sections/hero-section";
import { ImpactSection } from "@/sections/impact-section";
import { MusicArtistContentSection } from "@/sections/music-artist-content-section";
import { MotionAnimationSection } from "@/sections/motion-animation-section";
import { SelectClientsSection } from "@/sections/select-clients-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <div id="work">
        <MusicArtistContentSection />
      </div>
      <AIFilmsSection />
      <MotionAnimationSection />
      <CutOfWorkSection />
      <SelectClientsSection />
      <ImpactSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
