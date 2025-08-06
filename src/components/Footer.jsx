import "../styles/Footer.css";
import gitIcon from "../assets/github.png";
import fbIcon from "../assets/fb.png";

function Footer() {
  return (
    <div className="footer">
      <p className="footer-copyright">
        &copy; 2025 Supersite, Powered by News API
      </p>
      <div className="footer-links">
        <div className="footer-name-links">
          <button className="footer-home">Home</button>
          <a
            href="https://tripleten.com/"
            className="footer-tripleten"
            target="_blank"
            rel="noreferrer"
          >
            TripleTen
          </a>
        </div>
        <div className="footer-icon-links">
          <a
            href="https://github.com/nini2nis"
            className="footer-icon"
            target="_blank"
            rel="noreferrer"
          >
            <img src={gitIcon} alt="GitHub" className="footer-github" />
          </a>
          <a
            href="https://www.facebook.com"
            className="footer-icon"
            target="_blank"
            rel="noreferrer"
          >
            <img src={fbIcon} alt="FaceBook" className="footer-facebook" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default Footer;
