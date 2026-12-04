
import projects from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section className="py-24 border-t border-gray-500/10">
      <div className="max-w-6xl mx-auto px-6">

        <span className="text-blue-500 text-sm font-medium uppercase tracking-widest">
          Portfolio
        </span>

        <h2 className="text-3xl md:text-4xl font-bold mt-3">
          Mes projets
        </h2>

        <p className="text-[var(--muted)] mt-4 max-w-xl">
          Découvrez quelques projets réalisés dans le cadre
          de ma formation et de mon expérience en développement.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-12">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

      </div>
    </section>
  );
}
