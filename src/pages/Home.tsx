import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import logo from "../assets/img/logo/logo-removebg.png";
import "./../css/Home.css";
import RedirectButton from "../components/common/RedirectButton";

const Home = () => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from("#containerImage", {
        opacity: 0,
        scale: 0.9,
        y: 20,
        duration: 0.7,
      })
        .from(
          "#containerPresentation p",
          {
            opacity: 0,
            y: 18,
            duration: 0.6,
          },
          "-=0.35",
        )
        .from(
          "#containerPresentation > div",
          {
            opacity: 0,
            y: 14,
            duration: 0.5,
          },
          "-=0.3",
        );
    },
    { scope: containerRef },
  );

  return (
    <main ref={containerRef} id="mainAccueil">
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
            <RedirectButton text="Voir mon portfolio" link="/portfolio" />
          </div>
        </div>
      </div>
    </main>
  );
};

export default Home;
