import { Link } from "react-router-dom";
import type { AnchorLink } from "../../types/AnchorLink";
import styles from "./SectionHeader.module.css";

interface Props {
  title: string;
  subTitle?: string | null;
  allLink: AnchorLink[];
  isLink?: boolean;
}

const SectionHeader = ({ title, subTitle = null, allLink, isLink = false }: Props) => {
  return (
    <div className={`${styles.mainHeader} card`}>
      <h1 className={styles.title} data-gsap="header-title">{title}</h1>
      {subTitle && <h3 className={styles.subTitle}>{subTitle}</h3>}
      <div className={styles.link} data-gsap="header-links">
        {
        isLink 
        ? allLink.map((link) => (
          <Link to={link.anchor} >{ link.description }</Link>
        ))
        : allLink.map((link) => (
          <a key={link.anchor} href={link.anchor}>
            {link.description}
          </a>
        ))
        
        }
      </div>
    </div>
  );
};

export default SectionHeader;
