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

const competencesData: CompetencesImg[] = [
    {
        name: "HTML",
        image: htmlImage
    },
    {
        name: "CSS",
        image: cssImage
    },
    {
        name: "JavaScript",
        image: javascriptImage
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
        name: "git",
        image: gitImage
    },
    {
        name: "markdown",
        image: markdownImage
    },
    {
        name: "python",
        image: pythonImage
    },
    {
        name: "TypeScript",
        image: typescriptImage
    }
    
]

export { competencesData}