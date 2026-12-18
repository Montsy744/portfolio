import { Link } from "react-router-dom";
import styles from "./RedirectButton.module.css";

interface Props {
  text: string;
  link: string;
  external?: boolean;
}

const RedirectButton = ({ text, link, external = false }: Props) => {
  if (external || link.startsWith("mailto:")) {
    return (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.btn}
      >
        {text}
      </a>
    );
  }

  return (
    <Link to={link} className={styles.btn}>
      {text}
    </Link>
  );
};

export default RedirectButton;
