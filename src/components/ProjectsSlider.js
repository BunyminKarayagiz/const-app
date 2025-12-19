import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const ProjectsSlider = ({ projects }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
    }, 10000); // ⏱️ 10 saniye

    return () => clearInterval(interval); // cleanup
  }, [projects.length]);

  if (!projects || projects.length === 0) return null;
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative w-full max-w-5xl mx-auto">
      {/* SLIDE */}
      <div className="overflow-hidden rounded-2xl shadow-lg">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {projects.map((project) => (
            <div
              key={project.id}
              className="min-w-full h-[420px] relative bg-black"
            >
              {/* Image */}
              <img
                src={project.image || project.images?.[0]}
                alt={project.title}
                className="w-full h-full object-cover opacity-80"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-8 left-8 right-8">
                <h3 className="text-2xl md:text-3xl font-bold mb-2">
                  {project.title}
                </h3>

                <p className="text-gray-300 text-sm md:text-base mb-4">
                  📍 {project.location} · {project.year}
                </p>

                <button
                  onClick={() => navigate(`/proje/${project.id}`)}
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition"
                >
                  Proje Detayına Git →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CONTROLS */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 -translate-y-1/2 left-4 bg-black/60 hover:bg-black text-white w-10 h-10 rounded-full flex items-center justify-center"
      >
        ‹
      </button>

      <button
        onClick={nextSlide}
        className="absolute top-1/2 -translate-y-1/2 right-4 bg-black/60 hover:bg-black text-white w-10 h-10 rounded-full flex items-center justify-center"
      >
        ›
      </button>

      {/* DOTS */}
      <div className="flex justify-center gap-2 mt-4">
        {projects.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition
              ${
                index === currentIndex
                  ? "bg-white"
                  : "bg-gray-500 hover:bg-gray-400"
              }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ProjectsSlider;
