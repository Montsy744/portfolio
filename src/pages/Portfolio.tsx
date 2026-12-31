import { NavLink, Outlet } from "react-router-dom";
import SectionHeader from "../components/common/SectionHeader";

const links = [
  { anchor: "projects", description: "Projets personnels" },
  { anchor: "jobs", description: "Projets professionel" },
  { anchor: "school", description: "Projets universitaires" },
];

const Portfolio = () => {
    const title: string = "Portfolio"
    const subTitle: string = "Bienvenue sur mon portfolio ! Découvrez mes projets, compétences et réalisations en développement web.";

  return (
    <>
        <SectionHeader 
            title={title} 
            subTitle={subTitle} 
            allLink={links} 
            isLink={true} 
        />

        <Outlet />
    </>
  );
};

export default Portfolio;