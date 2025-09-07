function Study() {
  return (
    <section
      id="study"
      className="py-20 bg-[var(--secondary-color)]"
      data-name="study"
      data-file="components/Study.js"
    >
      <div className="container mx-auto px-6">
        <h2 className="section-title">Formation Académique</h2>

        <div className="grid sm:grid-cols-2 gap-8">
          {/* ETS */}
          <div className="group relative card hover:shadow-xl transition overflow-hidden cursor-pointer">
            {/* Effet shine */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>

            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
              Maîtrise en génie de la production automatisée
            </h3>
            <p className="text-[var(--primary-color)] mb-2">
              ÉTS, Montréal (2022-2024)
            </p>
            <p className="text-[var(--text-secondary)] text-sm">
              Spécialisation en automatisation industrielle et optimisation des
              processus.
            </p>
          </div>

          {/* Polytechnique */}
          <div className="group relative card hover:shadow-xl transition overflow-hidden cursor-pointer">
            {/* Effet shine */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>

            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
              Diplôme d’ingénieur en électrotechnique
            </h3>
            <p className="text-[var(--primary-color)] mb-2">
              ENPC, Constantine (2015-2020)
            </p>
            <p className="text-[var(--text-secondary)] text-sm">
              Formation approfondie en systèmes électriques, contrôle et
              instrumentation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Study;
