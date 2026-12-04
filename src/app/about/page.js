
import Navbar from "@/components/Navbar";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-32 pb-24">
        <div className="max-w-5xl mx-auto px-6">

          <span className="text-blue-500 text-sm font-medium uppercase tracking-widest">
            À propos
          </span>

          <h1 className="text-4xl md:text-5xl font-bold mt-4">
            Apprendre, créer et évoluer.
          </h1>

          <div className="mt-10 max-w-3xl space-y-6 text-[var(--muted)] leading-relaxed text-lg">
            <p>
              Je suis étudiant en ingénierie informatique à
              l'Université Privée de Fès et développeur Full Stack.
              Je m'intéresse particulièrement à la conception
              d'applications web modernes et aux solutions
              informatiques répondant à des besoins réels.
            </p>

            <p>
              Mon parcours m'a permis de travailler avec différentes
              technologies, notamment Laravel, PHP, JavaScript,
              React et Next.js, ainsi que des bases de données
              relationnelles.
            </p>

            <p>
              J'aime apprendre de nouvelles technologies, résoudre
              des problèmes techniques et transformer des idées
              en applications fonctionnelles.
            </p>
          </div>

          <div className="mt-20">
            <h2 className="text-2xl font-bold">
              Mon parcours
            </h2>

            <div className="mt-8 border-l-2 border-blue-500/40 pl-6 space-y-10">

              <div>
                <span className="text-blue-500 text-sm font-medium">
                  2025 – Aujourd'hui
                </span>
                <h3 className="text-lg font-semibold mt-2">
                  Ingénierie Génie Informatique
                </h3>
                <p className="text-[var(--muted)] mt-1">
                  Université Privée de Fès (UPF)
                </p>
              </div>

              <div>
                <span className="text-blue-500 text-sm font-medium">
                  2023 – 2025
                </span>
                <h3 className="text-lg font-semibold mt-2">
                  Technicien spécialisé en Développement Full Stack
                </h3>
                <p className="text-[var(--muted)] mt-1">
                  ISTA Al Adarissa – Fès
                </p>
              </div>

              <div>
                <span className="text-blue-500 text-sm font-medium">
                  2023
                </span>
                <h3 className="text-lg font-semibold mt-2">
                  Baccalauréat Sciences Physiques
                </h3>
                <p className="text-[var(--muted)] mt-1">
                  Fès, Maroc
                </p>
              </div>

            </div>
          </div>

        </div>
      </main>
    </>
  );
}
