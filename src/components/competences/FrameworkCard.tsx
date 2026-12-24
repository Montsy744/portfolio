import styles from "./FrameworkCard.module.css";

interface Props {
  image: string;
  name: string;
}

const FrameworkCard = ({ image, name }: Props) => {
  return (
    <div className={styles.skilsItem}>
      <img src={image} alt="" className={styles.logo} />
      <span>{name}</span>
    </div>
  );
};

export default FrameworkCard;