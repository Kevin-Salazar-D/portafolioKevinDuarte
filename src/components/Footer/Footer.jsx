import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import icons from "../../information/icons.js";
import "../../style/footer.css";

const Footer = ({ title, linkRepo, linkLinkedin }) => {
  return (
    <footer className="footer">
      <div className="footer-content">

        <p className="footer-cta">
          {title}
        </p>

        <div className="footer-links">
          <a href={linkRepo} target="_blank" rel="noreferrer">
            <icons.github />
          </a>

          <a href={linkLinkedin} target="_blank" rel="noreferrer">
            <icons.linkedin />
          </a>

          <a href="mailto:kevinyahirsalazar342@gmail.com">
            <icons.envelpo />
          </a>

          <a href="https://wa.me/523323777968">
            <icons.whatsapp />
          </a>
        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} Kevin Duarte
        </p>

      </div>
    </footer>
  );
};

export default Footer;
