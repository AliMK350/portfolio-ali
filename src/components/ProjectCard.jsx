
import { ExternalLink } from "lucide-react";

export default function ProjectCard({ project }) {
  return (
    <article className="group overflow-hidden rounded-xl border border-gray-500/15 bg-[var(--surface)] hover:border-blue-500/50 transition duration-300">

      <div className="aspect-video bg-gray-500/10 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
      </div>

      <div className="p-6">
        <span className="text-blue-500 text-sm font-medium">
          {project.category}
        </span>

        <h3 className="text-xl font-bold mt-3 group-hover:text-blue-500 transition">
          {project.title}
        </h3>

        <p className="text-[var(--muted)] text-sm leading-relaxed mt-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mt-5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs px-3 py-1 rounded-md bg-blue-500/10 text-blue-500"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-5 mt-6 text-sm">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-blue-500 transition"
          >
            GitHub <ExternalLink size={15} />
          </a>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-blue-500 hover:text-blue-400 transition"
            >
              Live Demo <ExternalLink size={15} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
