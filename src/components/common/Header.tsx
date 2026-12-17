import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/img/logo/logo-removebg-sansNom.png";
import styles from "./Header.module.css";
import { allLinks } from "../../constants/navigation";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.controls}>
          <button
            className={styles.menuToggle}
            type="button"
            aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isMenuOpen}
            aria-controls="header-links"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
          <div className={styles.logoWrapper}>
            <img src={logo} alt="Logo Hugo Straseele" />
          </div>
        </div>

        <nav
          id="header-links"
          aria-label="Navigation principale"
          className={`${styles.links} ${isMenuOpen ? styles.isOpen : ""}`}
        >
          {allLinks.map((item) => (
            <Link
              key={item.link}
              to={item.link}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.text}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;