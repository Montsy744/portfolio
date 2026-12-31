import "./../css/Competences.css";
import SectionHeader from "../components/common/SectionHeader";
import CompetencesCard from "../components/competences/CompetencesCard";
import { competencesData, frameworkData, softSkillsData } from "../constants/competences";
import { allCompetencesAnchor } from "../constants/navigation";
import LanguageCard from "../components/competences/LanguageCard";
import CardTitle from "../components/common/CardTitle";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Competences = () => {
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

      gsap.utils.toArray<HTMLElement>(".infoWrapper").forEach((wrapper) => {
        gsap.from(wrapper.querySelectorAll('[data-gsap="competences-card"]'), {
          opacity: 0,
          scale: 0.9,
          y: 20,
          duration: 0.1,
          ease: "power3.out",
          stagger: 0.1,
          clearProps: "transform",
          scrollTrigger: {
            trigger: wrapper,
            start: "top 80%",
            end: "bottom 15%",
            toggleActions: "play reverse play reverse",
          },
        });
      });
    },
    { scope: pageRef }
  );

  return (
    <main ref={pageRef}>
      <SectionHeader
        title="Mes compétences informatiques"
        allLink={allCompetencesAnchor}
      />

      <div id="competencesWrapper">
        <div id="Info">
          <CardTitle text="Langages, outils et système d'exploitation" />
          <div className="infoWrapper">
            {competencesData.map((picture) => (
              <LanguageCard key={picture.name} image={picture.image} name={picture.name} />
            ))}
          </div>
        </div>

        <CompetencesCard
          id="Framework"
          title="Framework, bibliothèque et SGBD"
          allPictures={frameworkData}
          needBtnGoTop={true}
        />

        <div id="SoftSkills">
          <CardTitle text="Soft skills" haveGoTopBtn={true} />
          <div className="infoWrapper">
            {softSkillsData.map((picture) => (
              <LanguageCard key={picture.name} name={picture.name} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Competences;