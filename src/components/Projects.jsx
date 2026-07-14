const projects = [
  {
    title: "Portfolio",
    description: "Responsive Portfolio"
  },
  {
    title: "Calculator",
    description: "Simple JavaScript Calculator"
  },
  {
    title: "Recommendation Based Library Management System",
    description: "LMS Project"
  }
];

function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>

      <div className="project-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;