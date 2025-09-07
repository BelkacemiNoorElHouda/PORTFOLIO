function Experience() {
  try {
    const experiences = [
      {
        summary:
          "Contribution à la mise en place et à la migration de systèmes de contrôle industriels (PLC/DCS), avec un accent sur la standardisation graphique et la communication entre systèmes.",
        highlights: [
          "Configuration et validation de systèmes DCS",
          "Conception et harmonisation d’interfaces opérateur (IHM)",
          "Mise en œuvre et test de communications Modbus/Ethernet/IP",
        ],
        tech: ["ABB 800xA", "MOD300", "OPC", "IHM"],
      },
      {
        summary:
          "Participation à des projets multidisciplinaires en automatisation industrielle, incluant l’étude d’instrumentation, la documentation technique et la coordination entre disciplines.",
        highlights: [
          "Mise à jour de P&ID et listes d’instruments",
          "Préparation de FAT/SAT et gestion documentaire",
          "Collaboration avec les équipes électricité et mécanique",
        ],
        tech: ["Siemens", "Rockwell", "AutoCAD Electrical", "P&ID"],
      },
      {
        summary:
          "Expérience pratique en programmation, mise en service et optimisation de systèmes automatisés, avec amélioration continue de la fiabilité des processus.",
        highlights: [
          "Programmation et mise en service PLC & HMI",
          "Rédaction de procédures et manuels techniques",
          "Optimisation des alarmes et des séquences de contrôle",
        ],
        tech: ["PLC", "SCADA", "Grafcet", "Ladder"],
      },
    ];

    return (
      <section
        id="experience"
        className="py-20 bg-white"
        data-name="experience"
        data-file="components/Experience.js"
      >
        <div className="container mx-auto px-6">
          <h2 className="section-title">Expérience Internationale</h2>
          <p className="text-center text-sm text-gray-500 mb-10">
            Aperçu des compétences et réalisations acquises à travers divers
            projets et collaborations à l’échelle internationale. Les détails
            précis sont disponibles lors d’un entretien.
          </p>

          <div className="grid gap-8 md:grid-cols-2">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="group relative card border border-[var(--border-color)] hover:border-transparent transition"
              >
                {/* Effet shine */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>

                {/* Résumé */}
                <p className="text-[var(--text-secondary)]">{exp.summary}</p>

                {/* Tech pills */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.tech.map((t, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full bg-[var(--secondary-color)] text-xs text-[var(--text-primary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Réalisations */}
                <details className="mt-4 group/open">
                  <summary className="cursor-pointer select-none text-sm text-[var(--primary-color)] hover:underline">
                    Réalisations principales
                  </summary>
                  <ul className="mt-3 list-disc list-inside text-sm text-[var(--text-secondary)] space-y-1">
                    {exp.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </details>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error("Experience component error:", error);
    return null;
  }
}

export default Experience;
