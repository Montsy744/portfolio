import styles from "./CardTitle.module.css";

interface Props {
  text: string;
  haveGoTopBtn?: boolean;
  onGoTop?: () => void;
}

const CardTitle = ({ text, haveGoTopBtn = false, onGoTop }: Props) => {
  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>{text}</h2>
      {haveGoTopBtn && (
        <button
          type="button"
          className={styles.goTopBtn}
          onClick={onGoTop ?? (() => window.scrollTo({ top: 0, behavior: "smooth" }))}
          aria-label="Go to top"
        >
          <i className="fa-solid fa-house" aria-hidden="true" />
        </button>
      )}
    </div>
  );
};

export default CardTitle;