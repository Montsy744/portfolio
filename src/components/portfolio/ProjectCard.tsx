import type { Project } from "../../types/Project"
import styles from "./ProjectCard.module.css"

interface Props {
    project: Project
}

const ProjectCard = ({ project }: Props) => {
    return (
        <div className={`card ${styles.mainContainer}`}>
            <div className={styles.containerImg}>
                <img src={project.imgProjet} alt={project.title} />
            </div>
        </div>
    )
}

export default ProjectCard