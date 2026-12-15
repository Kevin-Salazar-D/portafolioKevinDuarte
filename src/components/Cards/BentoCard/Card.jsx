import "../../../style/bentoCard.css";
import techIcons from "../../../information/icons.js";

const BentoCard = ({
  img,
  title,
  description,
  typeApp,
  tags = [],
  // Recibimos las props de tamaño (por defecto son 1x1)
  gridCols = "span 1",
  gridRows = "span 1",
  linkDemo = "#",
  linkRepo = "#",
  onClick,
}) => {
  return (
    <div
      className="project-card"
      onClick={onClick}
      style={{
        "--desktop-col": gridCols,
        "--desktop-row": gridRows,
      }}
    >
      <div className="card-image-wrapper">
        <img
          src={`${import.meta.env.BASE_URL}${img}`}
          alt={title}
          className="card-image"
        />
        <div className="card-overlay"></div>
      </div>

      <div className="card-content">
        <span className="type-badge">{typeApp}</span>

        <h3 className="card-title">{title}</h3>

        <p className="card-description">{description}</p>

        <div className="card-footer">
          <div className="tags-container">
            {tags.map((tag, i) => {
              const Icon = techIcons[tag];
              return Icon ? <Icon key={i} size={22} /> : null;
            })}
          </div>

          <div className="links-container">
            <a
              href={linkRepo}
              className="icon-link repo-link"
              target="_blank"
              rel="noreferrer"
              // Evitamos que el click abra el modal
              onClick={(e) => e.stopPropagation()}
            >
              <techIcons.github />
            </a>
            <a
              href={linkDemo}
              className="icon-link demo-link"
              target="_blank"
              rel="noreferrer"
              // Evitamos que el click abra el modal
              onClick={(e) => e.stopPropagation()}
            >
              <techIcons.link />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BentoCard;
