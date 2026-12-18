import DeveloperIntro from "../components/about/DeveloperIntro";
import SectionHeader from "../components/common/SectionHeader";
import { allAboutAnchor } from "../constants/navigation";
import "./../css/About.css"

const About = () => {
  return (
    <main>
      <SectionHeader title="À propos" allLink={allAboutAnchor} />
      <div id="aboutContainer">
        <DeveloperIntro />
      </div>
      
    </main>
  );
};

export default About;
