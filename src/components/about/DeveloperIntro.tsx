import styles from "./DeveloperIntro.module.css";
import picture from "../../assets/img/photo/imgDessinMe.png";
import RedirectButton from "../common/RedirectButton";
import CardTitle from "../common/CardTitle";
import { GraduationCap, LayoutTemplate, Rocket } from "lucide-react";

const DeveloperIntro = () => {
  const points = [
    {
      icon: GraduationCap,
      text: "Étudiant français en développement web, je me spécialise dans le front-end avec une vraie passion pour tout ce qui touche à l’expérience utilisateur. J’adore transformer des idées en sites web concrets, beaux et efficaces.",
    },
    {
      icon: LayoutTemplate,
      text: "Que ce soit pour créer des interfaces modernes, rendre un site fluide ou optimiser l’accessibilité, je mets un point d’honneur à coder propre et à respecter les bonnes pratiques du web.",
    },
    {
      icon: Rocket,
      text: "Curieux et motivé, je suis toujours partant pour relever de nouveaux défis, découvrir des technos, et continuer à progresser dans ce domaine qui bouge non-stop.",
    },
  ];

  return (
    <div id="Who" className={styles.Who}>
      <div className={`${styles.text} card`} data-gsap="intro-text">
        <CardTitle text="Hey, je suis Hugo Straseele" />

        <div className={styles.aboutPointContainer}>
          {points.map(({ icon: Icon, text }) => (
            <div className={styles.aboutPoint} key={text}>
              <span className={styles.aboutIcon}>
                <Icon size={22} strokeWidth={2} />
              </span>
              <p className="defaultText">{text}</p>
            </div>
          ))}
        </div>

        <div className={styles.contactBtn}>
          <RedirectButton
            text="Contactez-moi"
            link="mailto:hugostraseele.ohmycode@gmail.com?subject=Demande%20de%20Contact"
            external
          />
        </div>
      </div>
      <div className={`${styles.img} card `} data-gsap="intro-img">
        <img src={picture} alt="dessin de moi" />
      </div>
    </div>
  );
};

export default DeveloperIntro;
