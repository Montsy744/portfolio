import "./../css/Competences.css";
import SectionHeader from "../components/common/SectionHeader";
import CompetencesCard from "../components/competences/CompetencesCard";
import { competencesData } from "../constants/competences";
import { allCompetencesAnchor } from "../constants/navigation";
import LanguageCard from "../components/competences/LanguageCard";
import CardTitle from "../components/common/CardTitle";

const Competences = () => {
  return (
    <main>
      <SectionHeader
        title="Mes compétences informatiques"
        allLink={allCompetencesAnchor}
      />

      <div id="competencesWrapper">
        <div id="Info">
          <CardTitle text="Langages et outils" />
          <div className="infoWrapper">
            {competencesData.map((picture, index) => (
              <LanguageCard key={index} image={picture.image} name={picture.name} />
            ))}
          </div>
          
        </div>
        <CompetencesCard
          id="Info"
          title="Mes Compétences"
          allPictures={competencesData}
        />
      </div>
    </main>
  );
};

export default Competences;
