import {
  Award,
  GraduationCap,
  Laptop,
  Globe,
  Monitor,
  type LucideIcon,
} from "lucide-react";

export interface TimelineItem {
  icon: LucideIcon;
  title: string;
  period?: string;
  text: string;
  upcoming?: boolean;
}

export const timelineItems: TimelineItem[] = [
  {
    icon: Monitor,
    title: "Premiers pas dans l'informatique",
    period: "2022-2023",
    text: "C’est en classe de Première, grâce à la spécialité NSI, que j’ai découvert l’univers du code. J’y ai appris les bases de l’algorithmique en manipulant le langage Python, à travers des exercices concrets et progressifs. Cette première approche m’a donné le déclic : j’ai tout de suite accroché au raisonnement logique et à la façon dont on peut résoudre des problèmes par le code.",
  },
  {
    icon: GraduationCap,
    title: "Baccalauréat général",
    period: "2024",
    text: "En Terminale, j’ai approfondi mes connaissances en algorithmique et en programmation Python toujours via la spécialité NSI. J’ai commencé à bosser sur des notions plus poussées comme les structures de données, la récursivité ou encore la POO. Cette année-là, j’ai vraiment compris que le développement allait devenir plus qu’un simple cours pour moi : une vraie passion.",
  },
  {
    icon: Laptop,
    title: "BUT première année",
    period: "2024-2025",
    text: "Pendant ma première année de BUT Informatique, j’ai posé des bases solides en programmation (Java, C), en algorithmique avancée, et en développement web. J’ai aussi découvert des domaines clés comme les bases de données, les réseaux et la gestion de projet. Cette année m’a permis de vraiment structurer ma logique de dev, de bosser en équipe et de passer de simples scripts à des projets concrets et fonctionnels.",
  },
  {
    icon: Globe,
    title: "BUT deuxième année",
    period: "2025-2026",
    text: "Cette deuxième année a marqué un vrai tournant dans mon parcours. J’y ai consolidé mes bases en développement Java tout en découvrant des projets plus ambitieux et concrets. Au fil des mois, j’ai conçu plusieurs applications marquantes : un jeu de labyrinthe en Java/JavaFX structuré en MVC, un simulateur de casino en AsciiArt développé en équipe, une API REST en Java, ainsi qu’un shoot’em up en TypeScript. Ces projets m’ont permis de mieux comprendre la conception logicielle, les architectures modernes et le travail en équipe en méthodologie agile. Aujourd’hui, je me sens plus à l’aise pour concevoir des applications complètes et je m’oriente naturellement vers le développement web full stack, avec l’envie de créer des projets toujours plus aboutis.",
  },
  {
    icon: Award,
    title: "À venir",
    text: "Obtention de mon BUT Informatique",
    upcoming: true,
  },
];