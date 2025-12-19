import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "../services/firebase";
import { Link } from "react-router-dom";

function Projeler() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      const q = query(
        collection(db, "projects"),
        orderBy("start_date", "desc")
      );
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setProjects(data);
      setLoading(false);
    };

    fetchProjects();
  }, []);

  if (loading) {
    return <div className="text-center py-20 text-gray-400">Yükleniyor...</div>;
  }

  return (
    <section className="bg-[#121518] min-h-screen py-20 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl font-bold mb-12 text-center">
          Tüm Projelerimiz
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-[#1B1F24] rounded-xl overflow-hidden border border-gray-700 hover:border-blue-500 transition group"
            >
              {/* Image */}
              <div className="h-56 bg-black overflow-hidden">
                {project.images?.[0] && (
                  <img
                    src={project.images[0]}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                )}
              </div>

              {/* Content */}
              <div className="p-6 space-y-3">
                <span
                  className={`inline-block text-xs px-3 py-1 rounded-full ${
                    project.status
                      ? "bg-green-600/20 text-green-400"
                      : "bg-gray-600/20 text-gray-400"
                  }`}
                >
                  {project.status ? "Aktif Proje" : "Tamamlandı"}
                </span>

                <h3 className="text-xl font-semibold">{project.title}</h3>

                <p className="text-sm text-gray-400">
                  {project.location} · {project.year}
                </p>

                <Link
                  to={`/proje/${project.id}`}
                  className="inline-block mt-4 text-blue-400 hover:text-blue-300 font-medium"
                >
                  Detaylara Git →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projeler;
