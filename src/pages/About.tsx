import SectionHeader from "../components/common/SectionHeader"
import { allAboutAnchor } from "../constants/navigation"

const About = () => {
  return (
    <main>
        <SectionHeader title="À propos" allLink={ allAboutAnchor } />
    </main>
    
  )
}

export default About