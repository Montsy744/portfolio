import type { AnchorLink } from "../../types/AnchorLink";
import styles from "./SectionHeader.module.css";

interface Props {
  title: string;
  allLink: AnchorLink[];
}

const SectionHeader = ({ title, allLink }: Props) => {
  return (
    <div className={styles.mainHeader}>
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.link}>
        {allLink.map((link) => (
          <a key={link.anchor} href={link.anchor}>
            {link.description}
          </a>
        ))}
      </div>
    </div>
  );
};

export default SectionHeader;
