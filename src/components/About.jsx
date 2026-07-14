import profile from "../assets/photo.png"
function About() {
  return (
    <section id="about" className="about">

      <h2>About Me</h2>

      <div className="about-content">

        <img src={profile} alt="Profile" />

        <div>

          <p>
            I am a passionate web developer who enjoys creating attractive
            and user-friendly websites. I love learning new technologies
            and improving my skills every day.
          </p>

        </div>

      </div>

    </section>
  );
}

export default About;