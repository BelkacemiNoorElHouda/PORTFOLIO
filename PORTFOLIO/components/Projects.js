function Projects() {
  const [currentIndexes, setCurrentIndexes] = React.useState({});
  const [hoveredIndex, setHoveredIndex] = React.useState(null);
  const [modalProject, setModalProject] = React.useState(null);
  const [modalIndex, setModalIndex] = React.useState(0);

  const projects = [
    {
      title: "Projet d’ozonation - DCS ABB 800xA",
      technologies: ["ABB 800xA", "DCS", "Automatisation industrielle"],
      images: [
        "images/Cropscad4e2fc-9750-455a-8b91-4ddb050d5b7b_ORIGINAL.jpg",
        "images/OZONE SOLUTIONS 2008. Scheme of a typical ozonation process.png",
      ],
    },
    {
      title:
        "Modernisation de la station d’épuration des eaux usées (projet de migration) - DCS ABB 800xA MOD300",
      technologies: ["ABB 800xA", "ABB MOD300", "Migration systèmes", "IHM"],
      images: [
        "images/preview.jpg",
        "images/WhatsApp Image 2025-09-07 at 02.17.12_fd3ed8bb.jpg",
      ],
    },
    {
      title:
        "Projet GM-POSCO - Production de batteries électriques (Étude électrique & instrumentation P&ID)",
      technologies: ["Étude P&ID", "Instrumentation", "BlueBeam", "AutoCAD"],
      images: [
        "images/1722201299112.png",
        "images/4-Canada-invests-in-GM-POSCO-cathode-materials-facility-in-Québec-1200.jpg",
      ],
    },
    {
      title:
        "Modernisation d’un système d’homogénéisation du ciment - SIEMENS TIA Portal",
      technologies: ["Siemens TIA Portal", "SCADA", "Automates SIEMENS"],
      images: ["images/Silos-monolitici_3-2-899x1030.jpg", "images/image.jpg"],
    },
    {
      title:
        "Automatisation d’un système de maintenance des trains électriques - SIEMENS TIA Portal",
      technologies: ["Siemens TIA Portal", "Maintenance ferroviaire", "HMI"],
      images: [
        "images/14361-9274025.jpg",
        "images/JCEA-coffret-electrique-0207-1200px-1024x683.jpg",
      ],
    },
  ];

  // Lance le slider SEULEMENT quand on survole une carte
  React.useEffect(() => {
    if (hoveredIndex === null) return;
    const interval = setInterval(() => {
      setCurrentIndexes((prev) => {
        const updated = { ...prev };
        const project = projects[hoveredIndex];
        const current = prev[hoveredIndex] || 0;
        updated[hoveredIndex] = (current + 1) % project.images.length;
        return updated;
      });
    }, 1000); // vitesse 1s
    return () => clearInterval(interval);
  }, [hoveredIndex]);

  return (
    <section id="projects" className="py-20 bg-[var(--secondary-color)]">
      <div className="container mx-auto px-6">
        <h2 className="section-title">Projets</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((proj, idx) => {
            const current = currentIndexes[idx] || 0;
            return (
              <div
                key={idx}
                className="group relative card hover:shadow-xl transition overflow-hidden"
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Image Slider */}
                <div
                  className="h-48 w-full overflow-hidden rounded-lg mb-4 relative cursor-pointer"
                  onClick={() => {
                    setModalProject(proj);
                    setModalIndex(current);
                  }}
                >
                  <img
                    src={proj.images[current]}
                    alt={proj.title}
                    className="h-full w-full object-cover transition duration-700 ease-in-out transform group-hover:scale-105 opacity-100"
                  />

                  {/* Slide indicators */}
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                    {proj.images.map((_, i) => (
                      <span
                        key={i}
                        className={`w-2 h-2 rounded-full ${
                          i === current ? "bg-white" : "bg-gray-400"
                        }`}
                      ></span>
                    ))}
                  </div>
                </div>

                {/* Project Title */}
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-3">
                  {proj.title}
                </h3>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-2">
                  {proj.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full bg-white border border-[var(--border-color)] text-xs text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal d’image avec navigation */}
      {modalProject && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
          onClick={() => setModalProject(null)}
        >
          <div
            className="relative max-w-4xl w-full p-4"
            onClick={(e) => e.stopPropagation()} // évite de fermer si on clique sur l'image
          >
            {/* Bouton Fermer */}
            <button
              onClick={() => setModalProject(null)}
              className="absolute top-2 right-2 text-white text-2xl"
            >
              ✕
            </button>

            {/* Flèche gauche */}
            <button
              onClick={() =>
                setModalIndex(
                  (modalIndex - 1 + modalProject.images.length) %
                    modalProject.images.length
                )
              }
              className="absolute left-2 top-1/2 -translate-y-1/2 text-white text-3xl p-2 bg-black/40 rounded-full hover:bg-black/70"
            >
              ←
            </button>

            {/* Image affichée */}
            <img
              src={modalProject.images[modalIndex]}
              alt="Project enlarged"
              className="w-full h-auto rounded-lg shadow-lg"
            />

            {/* Flèche droite */}
            <button
              onClick={() =>
                setModalIndex((modalIndex + 1) % modalProject.images.length)
              }
              className="absolute right-2 top-1/2 -translate-y-1/2 text-white text-3xl p-2 bg-black/40 rounded-full hover:bg-black/70"
            >
              →
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;
