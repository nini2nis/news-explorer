import "../styles/About.css";
import aboutImage from "../assets/about.png";

function About() {
  return (
    <div className="about">
      <img className="about-image" src={aboutImage} alt="About Image" />
      <div className="about-text">
        <h3 className="about-title">About the author</h3>
        <p className="about-description">
          I am an aspiring web developer. Currently, I am finishing the Software
          Engineering program with TripleTen.
        </p>
        <p className="about-description">
          I have working knowledge with both front-end and back-end aspects of
          web developing.
        </p>
      </div>
    </div>
  );
}

export default About;
