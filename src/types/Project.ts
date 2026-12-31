export interface Analyse {
  apprentissage: string;
  difficultes: string;
  solutions: string;
  competences: string[];
  ameliorations: string;
}

export interface Project {
  imgProjet: string;
  title: string;
  description: string;
  analyse: Analyse;
  lienCode?: string;
  lienSite?: string;
  imgStack: string[];
}