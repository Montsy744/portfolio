import styles from "./LanguageCard.module.css"

interface Props {
  image: string;
  name: string;
}

const LanguageCard = ({ image, name }: Props) => {
  return (
    <div className={ styles.skilsItem } id={name}>
      <div className={ styles.containerLogo }>
        <img src={image} alt="" className={ styles.bg } />
        <img src={image} alt={`logo ${name}`} className={ styles.devant } />
      </div>
      <p>{name}</p>
    </div>
  );
};

export default LanguageCard;