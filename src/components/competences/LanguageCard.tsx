import styles from "./LanguageCard.module.css";

interface Props {
  image?: string;
  name: string;
}

const LanguageCard = ({ image, name }: Props) => {
  return (
    <div className={styles.skilsItem} id={name} data-gsap="competences-card">
      {image && <img src={image} alt="" className={styles.logo} />}
      <span className={styles.name}>{name}</span>
    </div>
  );
};

export default LanguageCard;