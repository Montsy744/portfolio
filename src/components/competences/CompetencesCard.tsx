import type { CompetencesImg } from "../../types/CompetencesImg";
import CardTitle from "../common/CardTitle";
import LanguageCard from "./LanguageCard";
import styles from "./CompetencesCard.module.css"

interface Props {
  id: string;
  title: string;
  allPictures: CompetencesImg[];
  needBtnGoTop?: boolean;
}

const CompetencesCard = ({
  id,
  title,
  allPictures,
  needBtnGoTop = false,
}: Props) => {
  return (
    <div id={id} className={`card`}>
      <CardTitle text={title} haveGoTopBtn={needBtnGoTop} />
      <div className={ styles.skilsWrapper }>
        {allPictures.map((picture, index) => (
          <LanguageCard key={index} image={picture.image} name={picture.name} />
        ))}
      </div>
    </div>
  );
};

export default CompetencesCard;
