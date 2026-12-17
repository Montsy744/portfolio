import { Link } from "react-router-dom";
import logo from "../assets/img/logo/logo-removebg.png";
import "./../css/Home.css";

const Home = () => {
  return (
    <main id="mainAccueil">
      <div id="containerMain">
        <div id="containerImage">
          <img src={logo} alt="Logo de Hugo Straseele" />
        </div>
        <div id="containerPresentation">
          <p>
            Développeur web passionné, je transforme vos idées en expériences
            digitales uniques.
          </p>
          <div>
            <Link to="/portfolio" id="btnPortfolio">Voir mon portfolio</Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Home;
