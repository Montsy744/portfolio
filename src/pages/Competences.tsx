import "./../css/Competences.css";
import SectionHeader from "../components/common/SectionHeader";
import CompetencesCard from "../components/competences/CompetencesCard";
import { competencesData } from "../constants/competences";
import { allCompetencesAnchor } from "../constants/navigation";

const Competences = () => {
  return (
    <main>
      <SectionHeader
        title="Mes compétences informatiques"
        allLink={allCompetencesAnchor}
      />

      <div id="competencesWrapper">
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
