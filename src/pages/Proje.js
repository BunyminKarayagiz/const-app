import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../services/firebase";

function Proje() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const ref = doc(db, "projects", id);
        const snap = await getDoc(ref);

        if (snap.exists()) {
          setProject(snap.data());
        }
      } catch (error) {
        console.error("Proje çekilirken hata:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white bg-[#1B1F24]">
        Yükleniyor...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white bg-[#1B1F24]">
        Proje bulunamadı
      </div>
    );
  }

  const startDate = project.start_date
    ? project.start_date.toDate().toLocaleDateString("tr-TR")
    : null;

  const finishDate = project.finish_date
    ? project.finish_date.toDate().toLocaleDateString("tr-TR")
    : null;

  return (
    <div className="bg-[#1B1F24] text-white min-h-screen">
      {/* HERO */}
      <div className="relative h-[60vh]">
        <img
          src={project.images?.[activeImage]}
          alt={project.title}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 bg-black/60 hover:bg-black text-white px-4 py-2 rounded-lg text-sm"
        >
          ← Geri
        </button>

        {/* Status */}
        <span
          className={`absolute top-6 right-6 px-4 py-1 rounded-full text-sm font-semibold
            ${
              project.status
                ? "bg-green-500/90 text-white"
                : "bg-gray-400/90 text-black"
            }
          `}
        >
          {project.status ? "Aktif Proje" : "Tamamlandı"}
        </span>

        {/* Title */}
        <div className="absolute bottom-10 left-6 right-6 max-w-5xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            {project.title}
          </h1>

          <p className="text-gray-300 text-lg">📍 {project.location}</p>
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-5xl mx-auto px-6 py-16 space-y-12">
        {/* Info */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[#121518] p-6 rounded-xl border border-gray-700">
            <p className="text-gray-400 text-sm mb-1">Başlangıç</p>
            <p className="font-semibold">{startDate || "-"}</p>
          </div>

          <div className="bg-[#121518] p-6 rounded-xl border border-gray-700">
            <p className="text-gray-400 text-sm mb-1">Bitiş</p>
            <p className="font-semibold">
              {project.status ? "Devam Ediyor" : finishDate || "-"}
            </p>
          </div>

          <div className="bg-[#121518] p-6 rounded-xl border border-gray-700">
            <p className="text-gray-400 text-sm mb-1">Durum</p>
            <p className="font-semibold">
              {project.status ? "Aktif" : "Tamamlandı"}
            </p>
          </div>
        </div>

        {/* Description */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Proje Hakkında</h2>
          <p className="text-gray-300 leading-relaxed">{project.description}</p>
        </div>

        {/* GALLERY */}
        {project.images?.length > 1 && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Galeri</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {project.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(index)}
                  className={`rounded-xl overflow-hidden border-2 transition
                    ${
                      activeImage === index
                        ? "border-blue-500"
                        : "border-transparent"
                    }
                  `}
                >
                  <img
                    src={img}
                    alt={`gallery-${index}`}
                    className="w-full h-32 object-cover hover:opacity-80"
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Proje;
