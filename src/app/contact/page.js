
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail } from "lucide-react";

export default function Contact() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-32 pb-24">
        <div className="max-w-5xl mx-auto px-6">

          <span className="text-blue-500 text-sm font-medium uppercase tracking-widest">
            Contact
          </span>

          <h1 className="text-4xl md:text-5xl font-bold mt-4">
            Travaillons ensemble.
          </h1>

          <p className="text-[var(--muted)] mt-6 max-w-xl leading-relaxed">
            Vous avez un projet, une opportunité ou simplement
            envie d'échanger ? Envoyez-moi un message.
          </p>

          <div className="grid md:grid-cols-2 gap-12 mt-14">

            {/* Contact information */}
            <div className="space-y-6">
              <h2 className="text-xl font-semibold">
                Mes coordonnées
              </h2>

              <a
                href="mailto:votre.email@example.com"
                className="flex items-center gap-4 p-5 rounded-xl border border-gray-500/20 hover:border-blue-500 transition"
              >
                <Mail className="text-blue-500" size={24} />
                <div>
                  <h3 className="font-semibold">E-mail</h3>
                  <p className="text-sm text-[var(--muted)]">
                    votre.email@example.com
                  </p>
                </div>
              </a>

              <a
                href="https://github.com/AliMK350"
                target="_blank"
                rel="noopener noreferrer"
                className="block p-5 rounded-xl border border-gray-500/20 hover:border-blue-500 transition"
              >
                <h3 className="font-semibold">GitHub</h3>
                <p className="text-sm text-[var(--muted)] mt-1">
                  AliMK350
                </p>
              </a>
            </div>

            {/* Contact form */}
            <div>
              <h2 className="text-xl font-semibold mb-6">
                Envoyez-moi un message
              </h2>

              <form
                action="https://formspree.io/f/mwlbeywr"
                method="POST"
                className="space-y-5"
              >
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Votre nom
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Votre nom"
                    className="w-full p-3 rounded-lg border border-gray-500/20 bg-[var(--surface)] outline-none focus:border-blue-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Votre e-mail
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="exemple@email.com"
                    className="w-full p-3 rounded-lg border border-gray-500/20 bg-[var(--surface)] outline-none focus:border-blue-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Sujet
                  </label>
                  <input
                    type="text"
                    name="subject"
                    required
                    placeholder="Sujet du message"
                    className="w-full p-3 rounded-lg border border-gray-500/20 bg-[var(--surface)] outline-none focus:border-blue-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Votre message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows="5"
                    placeholder="Écrivez votre message..."
                    className="w-full p-3 rounded-lg border border-gray-500/20 bg-[var(--surface)] outline-none focus:border-blue-500 transition resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition"
                >
                  Envoyer le message
                </button>
              </form>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
