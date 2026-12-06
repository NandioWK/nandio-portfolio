import { portfolioData } from "@/data/portfolio";
import { WinterAtmosphere } from "@/components/interactive/WinterAtmosphere";
import { KineticMarquee } from "@/components/interactive/KineticMarquee";
import { IntroGate } from "@/components/layout/IntroGate";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollThermometer } from "@/components/layout/ScrollThermometer";
import { ScrollTopHex } from "@/components/layout/ScrollTopHex";
import { FooterSection } from "@/components/layout/FooterSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { EducationJourney } from "@/components/sections/EducationJourney";
import { ProjectsGondola } from "@/components/sections/ProjectsGondola";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { CertificationsStack } from "@/components/sections/CertificationsStack";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <WinterAtmosphere />

      <IntroGate
        welcomeHeading={portfolioData.intro.welcomeHeading}
        subtitle={portfolioData.intro.subtitle}
        skipLabel={portfolioData.intro.skipLabel}
        wipeHint={portfolioData.intro.wipeHint}
      />

      <Navbar
        brandWordmark={portfolioData.identity.brandWordmark}
        brandDot={portfolioData.identity.brandDot}
        items={portfolioData.navigation}
      />

      <ScrollThermometer />

      <main id="main-content">
        <HeroSection
          identity={portfolioData.identity}
          hero={portfolioData.hero}
        />

        <KineticMarquee />

        <AboutSection about={portfolioData.about} />

        <EducationJourney education={portfolioData.education} />

        <ProjectsGondola projects={portfolioData.projects} />

        <ExperienceSection experience={portfolioData.experience} />

        <CertificationsStack certifications={portfolioData.certifications} />

        <ContactSection
          identity={portfolioData.identity}
          contact={portfolioData.contact}
        />
      </main>

      <FooterSection
        brandWordmark={portfolioData.identity.brandWordmark}
        brandDot={portfolioData.identity.brandDot}
        footer={portfolioData.footer}
        navItems={portfolioData.navigation}
        socials={portfolioData.contact.socials}
      />

      <ScrollTopHex />
    </>
  );
}
