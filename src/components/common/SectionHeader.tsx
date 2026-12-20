import type { AnchorLink } from "../../types/AnchorLink";
import styles from "./SectionHeader.module.css";

interface Props {
  title: string;
  allLink: AnchorLink[];
}

const SectionHeader = ({ title, allLink }: Props) => {
  return (
    <div className={`${styles.mainHeader} card`}>
      <h1 className={styles.title} data-gsap="header-title">{title}</h1>
      <div className={styles.link} data-gsap="header-links">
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
