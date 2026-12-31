import ProjectCard from "../../components/portfolio/ProjectCard";
import { personalProject } from "../../constants/portfolio/personalProject";
import "./../../css/Portfolio.css"

const Projects = () => {

  const description: string = "En parallèle de mes études, je développe régulièrement des projets personnels afin d’explorer de nouvelles technologies et d’approfondir mes compétences. Ces réalisations me permettent de tester des idées, de me former à des outils récents et de concrétiser ma curiosité pour le développement informatique. Qu’il s’agisse d’applications web, de petits jeux ou d’outils expérimentaux, chaque projet constitue pour moi un terrain d’apprentissage et d’innovation qui vient compléter ma formation universitaire.";

  return (
    <>
      <div className="card subTitle-section">
        <h1>Mes projets personnels</h1>
        <p className="defaultText">{ description }</p>
      </div>

      <div className="card-container-section">
        {
        personalProject.map((project) => (
            <ProjectCard project= {project}/>
        ))
        }
      </div>
    </>
  )
};

export default Projects;