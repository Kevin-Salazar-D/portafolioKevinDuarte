import "../../../style/experience.css";
import renderText from "../../../utils/renderText";
const ExperienceCard = ({
  urlImg,
  role,
  nameCompany,
  date,
  detailsExperience = [],
   
}) => {
  return (
    <article className="experience-item">
      <header className="experience-header">
        <div className="company-info">
          <img
            src={urlImg}
            alt={nameCompany}
            className="company-logo"
          />
          <div>
            <h3 className="job-title">{role}</h3>
            <span className="company-name">{nameCompany}</span>
          </div>
        </div>
        <time className="experience-date">{date}</time>
      </header>

      <div className="experience-details">
        <ul>
          {detailsExperience.map((activity, i) => (
            <li key={i}>{renderText(activity)}</li>
          ))}
        </ul>
      </div>
    </article>
  );
};

export default ExperienceCard;