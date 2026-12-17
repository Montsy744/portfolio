export interface InternalLink {
  link: string;
  text: string;
}

interface ExternalLink {
  id: number
  link: string;
  ariaLabel: string;
  class: string;
}

const navLinks: InternalLink[] = [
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

const legalLink: InternalLink = {
  link: "/mentionLegal",
  text: "Mentions légales"
}

const footerRedirectionLinks: ExternalLink[] = [
  {
    id: 1,
    link: "https://gitlab.univ-lille.fr/hugo.straseele.etu",
    ariaLabel: "GitLab",
    class: "fa-brands fa-square-gitlab fa-2x"
  },
  {
    id: 2,
    link: "https://github.com/Montsy744",
    ariaLabel: "GitHub",
    class: "fa-brands fa-github fa-2x"
  },
  {
    id: 3,
    link: "https://www.instagram.com/straseele_hugo/",
    ariaLabel: "Instagram",
    class: "fa-brands fa-instagram fa-2x"
  },
  {
    id: 4,
    link: "https://www.linkedin.com/in/hugo-straseele-187569337/",
    ariaLabel: "LinkedIn",
    class: "fa-brands fa-linkedin fa-2x"
  }
]

export { 
  navLinks,
  legalLink,
  footerRedirectionLinks
 };
