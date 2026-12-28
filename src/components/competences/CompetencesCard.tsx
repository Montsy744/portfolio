import type { CompetencesImg, Domain } from "../../types/CompetencesImg";
import CardTitle from "../common/CardTitle";
import styles from "./CompetencesCard.module.css";
import FrameworkCard from "./FrameworkCard";

interface Props {
  id: string;
  title: string;
  allPictures: CompetencesImg[];
  needBtnGoTop?: boolean;
}

const domains: { name: Domain; color: string }[] = [
  { name: "Interface", color: "#2563eb" },
  { name: "Serveur et données", color: "#c2410c" },
  { name: "3D et animation", color: "#6d28d9" },
];

const CompetencesCard = ({
  id,
  title,
  allPictures,
  needBtnGoTop = false,
}: Props) => {
  return (
    <div id={id} className={`card ${styles.wrapper}`}>
      <CardTitle text={title} haveGoTopBtn={needBtnGoTop} />
      <div className={styles.skilsWrapper}>
        {domains.map((domain) => (
          <section
            key={domain.name}
            className={styles.domain}
            style={{ borderTopColor: domain.color }}
          >
            <h3 className={styles.domainTitle}>{domain.name}</h3>
            {allPictures
              .filter((picture) => picture.domain === domain.name)
              .map((picture) => (
                <FrameworkCard
                  key={picture.name}
                  image={picture.image}
                  name={picture.name}
                />
              ))}
          </section>
        ))}
      </div>
    </div>
  );
};

export default CompetencesCard;