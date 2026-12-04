
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download, Code2, BriefcaseBusiness } from "lucide-react";

export default function Hero() {
  return (
    <section className="min-h-[85vh] flex items-center">
      <div className="max-w-6xl mx-auto px-6 w-full py-24">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <span className="text-blue-500 font-medium text-sm tracking-widest uppercase">
            Développeur Full Stack
          </span>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mt-6 leading-tight">
            Bonjour, je suis{" "}
            <span className="text-blue-500">Ali.</span>
            <br />
            Je construis des
            <br />
            applications web.
          </h1>

          <p className="text-[var(--muted)] text-lg mt-8 max-w-xl leading-relaxed">
            Étudiant en informatique et développeur Full Stack,
            passionné par la création d'applications modernes,
            performantes et utiles.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <Link
              href="/projects"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
            >
              Voir mes projets <ArrowRight size={18} />
            </Link>

            <a
              href="/cv/CV-Ali_Mejber.pdf"
              download
              className="flex items-center gap-2 border border-gray-500/30 px-6 py-3 rounded-lg hover:bg-gray-500/10 transition"
            >
              Télécharger mon CV <Download size={18} />
            </a>
          </div>

          <div className="flex items-center gap-5 mt-12">
            <a
              href="https://github.com/AliMK350"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-[var(--muted)] hover:text-blue-500 transition"
            >
              <Code2 size={23} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-[var(--muted)] hover:text-blue-500 transition"
            >
              <BriefcaseBusiness size={23} />
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
