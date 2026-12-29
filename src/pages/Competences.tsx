import "./../css/Competences.css";
import SectionHeader from "../components/common/SectionHeader";
import CompetencesCard from "../components/competences/CompetencesCard";
import { competencesData, frameworkData, softSkillsData } from "../constants/competences";
import { allCompetencesAnchor } from "../constants/navigation";
import LanguageCard from "../components/competences/LanguageCard";
import CardTitle from "../components/common/CardTitle";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Competences = () => {

  const pageRef = useRef<HTMLElement>(null);
  
  useGSAP(() => {
    const q = gsap.utils.selector(pageRef);
    const tl = gsap.timeline({ defaults: {ease: "power3.out"}})

    tl.from(q('#Info .infoWrapper [data-gsap="competences-card"]'), {
      opacity: 0,
        scale: 0.9,
        y: 20,
        duration: 0.7,
    },
    "-=0.35",)
  },
  { scope: pageRef })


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
            {competencesData.map((picture, index) => (
              <LanguageCard key={index} image={picture.image} name={picture.name} />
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
            {softSkillsData.map((picture, index) => (
              <LanguageCard key={index} name={picture.name} />
            ))}
          </div>
          
        </div>
      </div>
    </main>
  );
};

export default Competences;
