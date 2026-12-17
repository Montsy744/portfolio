interface HeaderLink {
  link: string;
  text: string;
}

const allLinks: HeaderLink[] = [
  {
    link: "/",
    text: "Accueil",
  },
  {
    link: "/pages/about",
    text: "À Propos",
  },
  {
    link: "/pages/competences",
    text: "Mes compétences",
  },
  {
    link: "/pages/portfolio",
    text: "Portfolio",
  },
  {
    link: "/pages/defis",
    text: "Défis",
  },
];

export { allLinks };
