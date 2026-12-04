
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-500/10 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-5">

        <Link href="/" className="text-xl font-bold">
          Ali<span className="text-blue-500">.</span>
        </Link>

        <p className="text-sm text-[var(--muted)] text-center">
          © 2026 Ali. Tous droits réservés.
        </p>

        <div className="flex gap-6 text-sm text-[var(--muted)]">
          <Link href="/about" className="hover:text-blue-500 transition">
            À propos
          </Link>
          <Link href="/projects" className="hover:text-blue-500 transition">
            Projets
          </Link>
          <Link href="/contact" className="hover:text-blue-500 transition">
            Contact
          </Link>
        </div>

      </div>
    </footer>
  );
}
