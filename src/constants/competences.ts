import type { CompetencesImg } from "../types/CompetencesImg"

import cssImage from "../assets/img/stack/css.png"
import gitImage from "../assets/img/stack/git.png"
import htmlImage from "../assets/img/stack/html.png"
import javaImage from "../assets/img/stack/java.png"
import javascriptImage from "../assets/img/stack/js.png"
import markdownImage from "../assets/img/stack/md.png"
import pythonImage from "../assets/img/stack/python.png"
import sqlImage from "../assets/img/stack/sql.png"
import typescriptImage from "../assets/img/stack/TypeScript.png"
import cImage from "../assets/img/stack/c.png"
import linuxImage from "../assets/img/stack/linux.png"
import windowsImage from "../assets/img/stack/windows.png"
import viteImage from "../assets/img/stack/vite.png"

import reactImage from "../assets/img/framework/REACT.png"
import vueImage from "../assets/img/framework/vue.png"
import tailwindImage from "../assets/img/framework/tailwindCss.png"
import daisyUIImage from "../assets/img/framework/DaisyUI.png"
import nodeImage from "../assets/img/framework/nodeJS.png"
import threeImage from "../assets/img/framework/threejs.png"
import gsapImage from "../assets/img/framework/GSAP.png"
import jdbcImage from "../assets/img/framework/jdbc.png"
import jeeImage from "../assets/img/framework/JEE.png"
import springImage from "../assets/img/framework/spring.png"
import springBootImage from "../assets/img/framework/springBoot.png"
import psqlImage from "../assets/img/framework/psql.png"
import sqliteImage from "../assets/img/framework/sqlite.png"

const competencesData: CompetencesImg[] = [
    
    {
        name: "JavaScript",
        image: javascriptImage
    },
    {
        name: "TypeScript",
        image: typescriptImage
    },
    {
        name: "Java",
        image: javaImage
    },
    {
        name: "SQL",
        image: sqlImage
    },
    {
        name: "python",
        image: pythonImage
    }, 
    {
        name: "C",
        image: cImage
    },
    {
        name: "HTML",
        image: htmlImage
    },
    {
        name: "CSS",
        image: cssImage
    },
    {
        name: "markdown",
        image: markdownImage
    },
    
    {
        name: "git",
        image: gitImage
    },
    {
        name: "vite",
        image: viteImage
    },

    {
        name: "linux",
        image: linuxImage
    },

    {
        name: "windows",
        image: windowsImage
    }
    
]

const frameworkData: CompetencesImg[] = [
  { name: "React", image: reactImage, domain: "Interface" },
  { name: "Vue", image: vueImage, domain: "Interface" },
  { name: "Tailwind CSS", image: tailwindImage, domain: "Interface" },
  { name: "Daisy UI", image: daisyUIImage, domain: "Interface" },
  { name: "Spring", image: springImage, domain: "Serveur et données" },
  { name: "Spring Boot", image: springBootImage, domain: "Serveur et données" },
  { name: "Postgresql", image: psqlImage, domain: "Serveur et données" },
  { name: "SQLite", image: sqliteImage, domain: "Serveur et données" },
  { name: "Node.js", image: nodeImage, domain: "Serveur et données" },
  { name: "Java EE", image: jeeImage, domain: "Serveur et données" },
  /*{ name: "JDBC", image: jdbcImage, domain: "Serveur et données" },*/
  { name: "Three.js", image: threeImage, domain: "3D et animation" },
  { name: "GSAP", image: gsapImage, domain: "3D et animation" },
];

const softSkillsData: CompetencesImg[] = [
    { name: "Travail en équipe" },
    { name: "Communication" },
    { name: "Créativité" },
    { name: "Esprit d’analyse" },
    { name: "Gestion du temps" },
    { name: "Adaptabilité" },
    { name: "Apprentissage continu" },
    { name: "Sens des responsabilités" },
]

export { competencesData, frameworkData, softSkillsData }