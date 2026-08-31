import { Contact } from "./portfolio/Contact";
import { Experience } from "./portfolio/Experience";
import { FeaturedWork } from "./portfolio/FeaturedWork";
import { Footer } from "./portfolio/Footer";
import { Hero } from "./portfolio/Hero";
import { Navigation } from "./portfolio/Navigation";
import { MobileContactDock } from "./portfolio/MobileContactDock";
import { PrivateWork } from "./portfolio/PrivateWork";
import { ProjectArchive } from "./portfolio/ProjectArchive";

export default function Portfolio() {
  return (
    <>
      <div className="cream-shell">
        <Navigation />
        <Hero />
      </div>
      <div className="dark-shell">
        <FeaturedWork />
        <ProjectArchive />
        <Experience />
        <PrivateWork />
        <Contact />
        <Footer />
      </div>
      <MobileContactDock />
    </>
  );
}
