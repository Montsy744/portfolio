import logoUnivLille from "../../assets/img/logo/logoUnivLille.png";
import logoIUT from "../../assets/img/logo/logoIut.png";
import styles from "./FormationInfo.module.css"
import CardTitle from "../common/CardTitle";

const FormationInfo = () => {
    return (
        
        <div id="Formation" className={ styles.Formation }>
                <div id="Apropos2imgHaut" className={`card ${styles.img}`}>
                    <img 
                        src={ logoIUT } 
                        alt="logo de l'IUT A de lille" 
                        className={ styles.imgLogoFormation }
                    />
                </div>
                <div id="Apropos2imgBas" className={`card ${styles.img}`}>
                    <img 
                        src={ logoUnivLille } 
                        alt="logo de l'université de lille" 
                        className={ styles.imgLogoFormation }
                    />
                </div>
                <div className={`${ styles.text } card`}>
                    <CardTitle text="Ma formation" haveGoTopBtn={true} />
                    <p>Je suis actuellement en BUT Informatique, un diplôme en 3 ans qui me permet de développer des compétences solides en développement et en gestion de projets tech. J'aime particulièrement l'approche pratique de cette formation avec beaucoup de projets concrets et des stages en entreprise. <a href="https://dossier.parcoursup.fr/Candidats/public/fiches/afficherFicheFormation?g_ta_cod=6888" target="_blank">Voir le site officiel</a> </p>
                    <div className={ styles.blocInfos }>
                        <div className={` ${styles.blocInfo} card `}>
                            <h3>3 ans</h3>
                            <p>de formation</p>
                        </div>
                        <div className={` ${styles.blocInfo} card `}>
                            <h3>22-26</h3>
                            <p>semaines de stage</p>
                        </div>
                    </div>

                </div>
            </div>

    )
}

export default FormationInfo