import type { Project } from "../../types/Project";
import reactImage from "../../assets/img/framework/REACT.png";
import tailwindCssImage from "../../assets/img/framework/tailwindCss.png";
import threeJsImage from "../../assets/img/framework/threejs.png";
import fondCalculatricePython from "../../assets/img/project/fondCalculatricePython.png";
import fondEdurhum from "../../assets/img/project/fondEdurhum.png";
import fondGSAPMojito from "../../assets/img/project/fondGSAPMojito.png";
import fondHerbergeInDHope from "../../assets/img/project/fondHerbergeInDHope.png";
import fondHerbergeInDHopeV2 from "../../assets/img/project/fondHerbergeInDHopeV2.png";
import fondJeuDeDevinette from "../../assets/img/project/fondJeuDeDevinette.png";
import fondJeuDeTire from "../../assets/img/project/fondJeuDeTire.png";
import fondMarkdownEditeur from "../../assets/img/project/fondMarkdownEditeur.png";
import fondParticulesThreeJ from "../../assets/img/project/fondParticulesThreeJ.png";
import fondTodoListReact from "../../assets/img/project/fondTodoListReact.png";
import fonPasswordGenerator from "../../assets/img/project/fonPasswordGenerator.png";
import loaderImage from "../../assets/img/project/loader.png";
import cssImage from "../../assets/img/stack/css.png";
import gitImage from "../../assets/img/stack/git.png";
import htmlImage from "../../assets/img/stack/html.png";
import jsImage from "../../assets/img/stack/js.png";
import pythonImage from "../../assets/img/stack/python.png";
import typescriptImage from "../../assets/img/stack/TypeScript.png";
import viteImage from "../../assets/img/stack/vite.png";

export const personalProject: Project[] = [
  {
    imgProjet: fondHerbergeInDHopeV2,
    title: "Herberge In d'Hope (Refonte)",

    description:
      "Ce projet personnel consiste en la refonte d’un site de restaurant que j’avais précédemment réalisé. L’objectif était de moderniser l’interface et de migrer vers des technologies récentes comme React et Tailwind CSS. J’ai entièrement repris le développement en améliorant la structure et le design. Le résultat est un site plus moderne et agréable à utiliser.",

    analyse: {
      apprentissage:
        "Refactorisation d’un projet existant et migration vers React.",
      difficultes:
        "Repenser l’architecture du projet.",
      solutions:
        "Découpage en composants.",
      competences: ["React", "Refactoring", "UI"],
      ameliorations:
        "Ajouter des fonctionnalités dynamiques (réservations).",
    },

    lienCode: "https://github.com/Montsy744/Herberge_In_d_Hope",
    lienSite: "https://herberge-in-d-hope.vercel.app/",

    imgStack: [
      reactImage,
      viteImage,
      tailwindCssImage,
      cssImage,
      jsImage,
      gitImage,
    ],
  },
  {
    imgProjet: fondGSAPMojito,
    title: "Mojito Landing Page",

    description:
      "Ce projet personnel consiste en la création d’une landing page animée pour un bar à cocktails fictif. Réalisé individuellement avec React et GSAP, il avait pour objectif de découvrir les animations avancées et d’améliorer l’expérience utilisateur. J’ai conçu l’interface et intégré des animations fluides et dynamiques. Le résultat est une page interactive et moderne.",

    analyse: {
      apprentissage:
        "Utilisation de GSAP pour créer des animations avancées.",
      difficultes:
        "Synchronisation et performance des animations.",
      solutions:
        "Tests et ajustements progressifs.",
      competences: ["React", "GSAP", "UX/UI", "Animation"],
      ameliorations:
        "Ajouter des interactions plus avancées.",
    },

    lienCode: "https://github.com/Montsy744/GSAP_Mojito_landingPage",
    lienSite: "https://gsap-mojito-landing-page-orpin.vercel.app/",

    imgStack: [
      reactImage,
      viteImage,
      tailwindCssImage,
      cssImage,
      jsImage,
      gitImage,
    ],
  },
  {
    imgProjet: fondTodoListReact,
    title: "Une TodoList React",

    description:
      "Ce projet personnel, réalisé individuellement, consiste en une application de gestion de tâches développée avec React, TypeScript et Tailwind CSS. L’objectif était de découvrir React, de comprendre la gestion d’état et de concevoir une interface moderne. J’ai développé l’ensemble de l’application en structurant le code en composants et en implémentant les fonctionnalités principales comme l’ajout et la suppression de tâches. Le résultat est une application fonctionnelle, responsive et déployée en ligne.",

    analyse: {
      apprentissage:
        "J’ai appris à structurer une application React et à utiliser TypeScript pour sécuriser mon code.",
      difficultes:
        "Compréhension du state et du typage TypeScript.",
      solutions:
        "Documentation officielle et pratique progressive.",
      competences: ["React", "TypeScript", "Gestion d’état", "UI/UX"],
      ameliorations:
        "Ajouter une persistance des données avec un backend ou localStorage.",
    },

    lienCode: "https://github.com/Montsy744/A_react_todo_list",
    lienSite: "https://a-react-todo-list.vercel.app/",

    imgStack: [
      typescriptImage,
      reactImage,
      viteImage,
      tailwindCssImage,
      jsImage,
      gitImage,
    ],
  },

  {
    imgProjet: fondMarkdownEditeur,
    title: "Editeur Markdown",

    description:
      "Ce projet personnel, réalisé individuellement, est mon premier projet avec React. Il s’agit d’un éditeur Markdown permettant de visualiser en temps réel le rendu HTML du texte saisi. L’objectif était de découvrir les bases de React, notamment les composants et le rendu dynamique. J’ai développé l’ensemble de l’application et mis en place une logique de transformation du Markdown en HTML. Le projet est fonctionnel et permet une prévisualisation instantanée.",

    analyse: {
      apprentissage:
        "Découverte des bases de React et du rendu dynamique.",
      difficultes:
        "Comprendre le fonctionnement des props et du state.",
      solutions:
        "Progression étape par étape avec des tests simples.",
      competences: ["React", "JavaScript", "Logique front"],
      ameliorations:
        "Améliorer le design et ajouter plus de fonctionnalités Markdown.",
    },

    lienCode: "https://github.com/Montsy744/EditeurMd",
    lienSite: "https://montsy744.github.io/EditeurMd/",

    imgStack: [
      reactImage,
      cssImage,
      jsImage,
      gitImage,
    ],
  },
  {
    imgProjet: fondHerbergeInDHope,
    title: "Herberge In d'Hope",

    description:
      "Ce projet personnel est un site vitrine pour un restaurant traditionnel. Réalisé individuellement avec HTML, CSS et JavaScript, il avait pour objectif de mettre en pratique les bases du développement web. J’ai développé l’ensemble du site. Le résultat est un site simple et fonctionnel.",

    analyse: {
      apprentissage:
        "Bases du développement web.",
      difficultes:
        "Structuration HTML et mise en page.",
      solutions:
        "Pratique et répétition.",
      competences: ["HTML", "CSS", "JS"],
      ameliorations:
        "Refonte avec technologies modernes (réalisée).",
    },

    lienCode: "https://github.com/Montsy744/Herberge_In_d_Hope",
    lienSite: "https://montsy744.github.io/Herberge_In_d_Hope/",

    imgStack: [
      htmlImage,
      cssImage,
      jsImage,
      gitImage,
    ],
  },

  {
    imgProjet: fondEdurhum,
    title: "Site du bureau des étudiants",

    description:
      "Ce projet personnel, réalisé individuellement, a été conçu pour répondre à un besoin réel : créer un site pour le bureau des étudiants du BUT informatique de l’Université de Lille. L’objectif était de centraliser les informations et événements. J’ai développé et mis en ligne le site. Le résultat est un site fonctionnel utilisé pour présenter les activités du BDE.",

    analyse: {
      apprentissage:
        "Travail sur un projet réel avec des utilisateurs.",
      difficultes:
        "Adapter le site aux besoins.",
      solutions:
        "Simplification de l’interface.",
      competences: ["HTML", "CSS", "JS", "Gestion de projet"],
      ameliorations:
        "Ajouter un système dynamique.",
    },

    lienCode: "https://github.com/Montsy744/edurhum-site",
    lienSite: "https://montsy744.github.io/edurhum-site/",

    imgStack: [
      htmlImage,
      cssImage,
      jsImage,
      gitImage,
    ],
  },

  {
    imgProjet: fondJeuDeDevinette,
    title: "Jeu de devinette de mot",

    description:
      "Ce projet personnel, réalisé individuellement en une journée, consiste en un jeu de devinette de mots développé en HTML, CSS et JavaScript. L’objectif était de travailler la logique et la rapidité de développement. J’ai développé l’ensemble du jeu. Le résultat est un jeu fonctionnel avec vérification des réponses.",

    analyse: {
      apprentissage:
        "Amélioration de la logique JavaScript.",
      difficultes:
        "Gestion des conditions.",
      solutions:
        "Tests rapides.",
      competences: ["JavaScript", "Logique"],
      ameliorations:
        "Ajouter score et niveaux.",
    },

    lienCode: "https://github.com/Montsy744/jeuDeDevinette",
    lienSite: "https://montsy744.github.io/jeuDeDevinette/",

    imgStack: [
      htmlImage,
      cssImage,
      jsImage,
      gitImage,
    ],
  },

  {
    imgProjet: fondJeuDeTire,
    title: "Jeu de tir",

    description:
      "Ce projet personnel, réalisé individuellement en une journée, est un jeu de tir simple développé en JavaScript. L’objectif était de créer un jeu interactif rapidement. J’ai développé l’ensemble du projet. Le résultat est un jeu jouable avec interactions utilisateur.",

    analyse: {
      apprentissage:
        "Gestion des événements.",
      difficultes:
        "Synchronisation des actions.",
      solutions:
        "Approche simple.",
      competences: ["JavaScript"],
      ameliorations:
        "Ajouter animations et difficulté.",
    },

    lienCode: "https://github.com/Montsy744/jeuDeTire",
    lienSite: "https://montsy744.github.io/jeuDeTire/",

    imgStack: [
      htmlImage,
      cssImage,
      jsImage,
      gitImage,
    ],
  },

  {
    imgProjet: fonPasswordGenerator,
    title: "Générateur de mot de passe",

    description:
      "Ce projet personnel consiste en un générateur de mot de passe développé en HTML, CSS et JavaScript. L’objectif était de manipuler des chaînes de caractères et créer un outil utile. J’ai développé l’ensemble du projet. Le résultat est un générateur fonctionnel.",

    analyse: {
      apprentissage:
        "Logique aléatoire.",
      difficultes:
        "Génération cohérente.",
      solutions:
        "Fonctions JS adaptées.",
      competences: ["JavaScript"],
      ameliorations:
        "Ajouter options personnalisées.",
    },

    lienCode: "https://github.com/Montsy744/genratorPassword/",
    lienSite: "https://montsy744.github.io/genratorPassword/",

    imgStack: [
      htmlImage,
      cssImage,
      jsImage,
      gitImage,
    ],
  },

  {
    imgProjet: fondCalculatricePython,
    title: "Calculatrice Python",

    description:
      "Ce projet personnel consiste en une calculatrice développée en Python avec Tkinter. L’objectif était de découvrir le développement d’interfaces desktop. J’ai réalisé l’ensemble du projet. Le résultat est une application fonctionnelle.",

    analyse: {
      apprentissage:
        "Découverte de Tkinter.",
      difficultes:
        "Interface graphique.",
      solutions:
        "Documentation.",
      competences: ["Python", "Tkinter"],
      ameliorations:
        "Améliorer design.",
    },

    lienCode: "https://github.com/Montsy744/calculator.py",
    lienSite: "https://montsy744.itch.io/calculatrice-tkinter",

    imgStack: [
      pythonImage,
      gitImage,
    ],
  },

  {
    imgProjet: fondParticulesThreeJ,
    title: "Nuages de particules",

    description:
      "Ce projet personnel est une expérimentation avec Three.js pour créer un nuage de particules. L’objectif était de découvrir la 3D sur le web. J’ai développé cette démonstration. Le résultat est une visualisation fonctionnelle.",

    analyse: {
      apprentissage:
        "Bases de la 3D web.",
      difficultes:
        "Concepts 3D.",
      solutions:
        "Tutoriels.",
      competences: ["Three.js"],
      ameliorations:
        "Créer une scène interactive.",
    },

    lienCode: "https://github.com/Montsy744/particuleThreeJS",
    lienSite: "",

    imgStack: [
      htmlImage,
      cssImage,
      threeJsImage,
      jsImage,
      gitImage,
    ],
  },

  {
    imgProjet: loaderImage,
    title: "Loader",

    description:
      "Ce projet personnel consiste en la création d’un loader animé en CSS. L’objectif était de travailler les animations. J’ai réalisé cette animation. Le résultat est un loader fluide présenté sur mes réseaux.",

    analyse: {
      apprentissage:
        "Animations CSS.",
      difficultes:
        "Fluidité.",
      solutions:
        "Ajustements.",
      competences: ["CSS"],
      ameliorations:
        "Créer une librairie d’animations.",
    },

    lienCode: "https://github.com/Montsy744/loader",
    lienSite: "https://montsy744.github.io/loader/",

    imgStack: [
      htmlImage,
      cssImage,
      jsImage,
      gitImage,
    ],
  },
];
