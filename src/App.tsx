import { Footer } from "./components/layout/Footer";
import { Header } from "./components/layout/Header";
import { AboutSection } from "./components/sections/AboutSection";
import { CategoriesSection } from "./components/sections/CategoriesSection";
import { ContactSection } from "./components/sections/ContactSection";
import { GallerySection } from "./components/sections/GallerySection";
import { HeroSection } from "./components/sections/HeroSection";
import { navItems } from "./data/siteContent";
import { useActiveSection } from "./hooks/useActiveSection";

const sectionIds = navItems.map((item) => item.id);

export default function App() {
  const activeId = useActiveSection(sectionIds);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-gold focus:px-4 focus:py-2 focus:font-bold focus:text-forest"
      >
        انتقل إلى المحتوى
      </a>
      <Header activeId={activeId} />
      <main id="main">
        <HeroSection />
        <AboutSection />
        <CategoriesSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
