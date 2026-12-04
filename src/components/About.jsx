
import { Code2, GraduationCap, Rocket } from "lucide-react";

const skills = [
  "PHP", "Laravel", "JavaScript", "React",
  "Next.js", "Java", "Spring Boot",
  "React Native", "Flutter", "MySQL",
  "PostgreSQL", "Docker", "Git"
];

export default function About() {
  return (
    <section className="py-24 border-t border-gray-500/10">
      <div className="max-w-6xl mx-auto px-6">

        <div className="mb-12">
          <span className="text-blue-500 text-sm font-medium uppercase tracking-widest">
            À propos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            Qui suis-je ?
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">

          <div>
            <p className="text-[var(--muted)] leading-relaxed text-lg">
              Je suis étudiant en ingénierie informatique et
              développeur Full Stack. J'aime concevoir des
              applications web et mobiles, résoudre des problèmes
              techniques et découvrir de nouvelles technologies.
            </p>

            <p className="text-[var(--muted)] leading-relaxed mt-5">
              Je m'intéresse particulièrement au développement
              backend avec Laravel et à la création d'interfaces
              modernes avec React et Next.js.
            </p>
          </div>

          <div className="grid gap-5">

            <div className="flex gap-4 items-start">
              <Code2 className="text-blue-500 mt-1" size={24} />
              <div>
                <h3 className="font-semibold">Développement</h3>
                <p className="text-sm text-[var(--muted)] mt-1">
                  Applications web et mobiles.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <GraduationCap className="text-blue-500 mt-1" size={24} />
              <div>
                <h3 className="font-semibold">Formation</h3>
                <p className="text-sm text-[var(--muted)] mt-1">
                  Ingénierie Génie Informatique – UPF.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <Rocket className="text-blue-500 mt-1" size={24} />
              <div>
                <h3 className="font-semibold">Objectif</h3>
                <p className="text-sm text-[var(--muted)] mt-1">
                  Concevoir des solutions numériques utiles
                  et performantes.
                </p>
              </div>
            </div>

          </div>
        </div>

        <div className="mt-16">
          <h3 className="text-xl font-semibold mb-6">
            Technologies & compétences
          </h3>

          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-lg border border-gray-500/20 bg-[var(--surface)] text-sm hover:border-blue-500 transition"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
