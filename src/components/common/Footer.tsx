import { Link } from "react-router-dom";
import styles from "./Footer.module.css";
import { footerRedirectionLinks, legalLink } from "../../constants/navigation";

const Footer = () => {
  const actualYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.containerFooter}>
        <div className={styles.gaucheFooter}>
          <p>© {actualYear} Hugo Straseele.</p>
          <Link to={legalLink.link} className="underline-effect">
            {legalLink.text}
          </Link>
        </div>
        <div className={styles.socialLinks}>
          {footerRedirectionLinks.map((link) => (
            <a
              key={link.id}
              href={link.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.ariaLabel}
            >
              <i
                className={ link.class }
                aria-hidden="true"
              ></i>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
