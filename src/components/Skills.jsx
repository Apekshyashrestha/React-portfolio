const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "UI/UX",
  "React",
  "Laravel",
  "MYSQL"
];

function Skills(){

  return(

    <section id="skills">

      <h2>Skills</h2>

      <div className="skill-box">

        {skills.map((skill)=>(

          <div className="skill" key={skill}>
            {skill}
          </div>

        ))}

      </div>

    </section>

  );

}

export default Skills;