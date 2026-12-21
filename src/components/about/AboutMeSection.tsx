import styles from "./AboutMeSection.module.css";
import picture from "./../../assets/img/photo/dessinMePersonnalité.png";
import CardTitle from "../common/CardTitle";

const AboutMeSection = () => {
  const likeText = [
    " En dehors du code, j’ai plein de passions qui nourrissent ma créativité et ma façon de penser.",
    "Les jeux vidéo occupent une grosse place dans mon quotidien — j’adore analyser les mécaniques, les univers, et ce qu’ils peuvent m’apprendre en termes d’interaction et de design.",
    "Côté lecture, je suis fan de Stephen King pour ses ambiances sombres, et de Harry Potter pour l’imaginaire et la nostalgie.",
    "Et bien sûr, la musique m’accompagne tout le temps, surtout quand je code. Un bon son et je rentre dans ma bulle de concentration.",
    "Ces univers m’inspirent, influencent ma façon de créer, et m’aident à toujours garder l’esprit ouvert.",
  ];

  return (
    <div id="AboutMe" className={`${styles.wrapper}`}>
      <div className={`card ${styles.title}`}>
        <CardTitle text="À propos de moi" haveGoTopBtn={true} />
      </div>
      <div className={`card ${styles.personality}`}>
        <h3>Ma personnalité</h3>
        <img src={picture} alt="dessin de moi" />
        <div id="div2Texte">
          <p>
            Je suis plutôt du genre calme, posé, mais ultra motivé quand un
            projet me parle. J’adore bosser en équipe, brainstormer, et aider à
            débuger les bugs relous. Je suis aussi curieux, j’aime bien
            comprendre comment tout fonctionne, quitte à creuser un peu trop
            loin parfois. Bref, un mélange de rigueur, de créativité, et de
            bonne humeur, toujours partant pour apprendre.
          </p>
        </div>
      </div>
      <div className={`card ${styles.whatILike}`}>
        <h3>Ce que j’aime</h3>

        {likeText.map((t, index) => (
          <p key={index}>{t}</p>
        ))}
      </div>
    </div>
  );
};

export default AboutMeSection;
