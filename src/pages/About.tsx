import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import DeveloperIntro from "../components/about/DeveloperIntro";
import SectionHeader from "../components/common/SectionHeader";
import { allAboutAnchor } from "../constants/navigation";
import "./../css/About.css";
import FormationInfo from "../components/about/FormationInfo";
import Timeline from "../components/about/Timeline";
import AboutMeSection from "../components/about/AboutMeSection";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const pageRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const headerTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      headerTl
        .from('[data-gsap="header-title"]', {
          opacity: 0,
          y: 20,
          duration: 0.6,
          clearProps: "transform",
        })
        .from(
          '[data-gsap="header-links"] a',
          {
            opacity: 0,
            y: 12,
            duration: 0.45,
            stagger: 0.08,
            clearProps: "transform",
          },
          "-=0.35"
        );

      const introTl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: "#Who",
          start: "top 80%",
          once: true,
        },
      });

      introTl
        .from('[data-gsap="intro-text"] > *', {
          opacity: 0,
          y: 18,
          duration: 0.55,
          stagger: 0.1,
          clearProps: "transform",
        })
        .from(
          '[data-gsap="intro-img"]',
          {
            opacity: 0,
            scale: 0.94,
            x: 24,
            duration: 0.7,
            clearProps: "transform",
          },
          "<"
        );
    },
    { scope: pageRef }
  );

  return (
    <main ref={pageRef}>
      <SectionHeader title="À propos" allLink={allAboutAnchor} />
      <div id="aboutContainer">
        <DeveloperIntro />
        <FormationInfo />
        <Timeline />
        <AboutMeSection />
      </div>
    </main>
  );
};

export default About;