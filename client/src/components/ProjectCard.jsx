export default function ProjectCard({ project }) {
  return (
    <article className="card card--interactive project-card">
      <div className="project-card__media">
        <img
          src={project.image_url}
          alt={`${project.name} — ${project.category}`}
          loading="lazy"
          width="800"
          height="450"
        />
      </div>
      <div className="project-card__body">
        <div className="project-card__category">{project.category}</div>
        <h3>{project.name}</h3>
        <p className="project-card__summary">{project.summary}</p>
      </div>
    </article>
  );
}
