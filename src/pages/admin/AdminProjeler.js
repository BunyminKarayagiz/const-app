import { useState, useEffect } from "react";
import { db } from "../../services/firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import AdminAddProject from "./AdminAddProject";

const AdminProjeler = () => {
  const [projects, setProjects] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [editProject, setEditProject] = useState(null);

  const fetchProjects = async () => {
    const snapshot = await getDocs(collection(db, "projects"));
    const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    setProjects(data);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Bu projeyi silmek istediğinize emin misiniz?")) {
      await deleteDoc(doc(db, "projects", id));
      fetchProjects(); // Listeyi güncelle
    }
  };

  const handleEdit = (project) => {
    setEditProject(project);
    setShowAdd(true); // Edit modalını aç
  };

return (
  <div className="space-y-6">
    {/* Header */}
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <h2 className="text-2xl font-bold text-gray-800">Projeler</h2>

      <button
        onClick={() => {
          setShowAdd(!showAdd);
          setEditProject(null);
        }}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-white transition
          ${showAdd ? "bg-gray-500 hover:bg-gray-600" : "bg-blue-600 hover:bg-blue-700"}
        `}
      >
        {showAdd ? "İptal" : "➕ Proje Ekle"}
      </button>
    </div>

    {/* Add / Edit Form */}
    {showAdd && (
      <div className="bg-gray-50 border rounded-xl p-4 shadow-sm">
        <AdminAddProject
          fetchProjects={fetchProjects}
          editProject={editProject}
          setShowAdd={setShowAdd}
          setEditProject={setEditProject}
        />
      </div>
    )}

    {/* Empty State */}
    {projects.length === 0 ? (
      <div className="text-center py-20 text-gray-500">
        <p className="text-lg font-medium">Henüz proje eklenmemiş</p>
        <p className="text-sm mt-1">Yeni bir proje ekleyerek başlayabilirsin 🚀</p>
      </div>
    ) : (
      /* Project Grid */
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => {
          const startDate = project.start_date
            ? project.start_date.toDate().toLocaleDateString("tr-TR")
            : null;

          const finishDate = project.finish_date
            ? project.finish_date.toDate().toLocaleDateString("tr-TR")
            : null;

          return (
            <div
              key={project.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden relative"
            >
              {/* Status Badge */}
              <span
                className={`absolute top-3 left-3 px-3 py-1 text-xs font-semibold rounded-full
                  ${
                    project.status
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-200 text-gray-700"
                  }
                `}
              >
                {project.status ? "Aktif" : "Tamamlandı"}
              </span>

              {/* Image */}
              {project.images?.[0] && (
                <img
                  src={project.images[0]}
                  alt={project.title}
                  className="w-full h-48 object-cover bg-gray-100"
                />
              )}

              {/* Content */}
              <div className="p-4 flex flex-col h-full">
                <h3 className="text-lg font-bold text-gray-800 mb-1">
                  {project.title}
                </h3>

                <p className="text-sm text-gray-600 line-clamp-3 mb-3">
                  {project.description}
                </p>

                <div className="text-sm text-gray-500 space-y-1 mb-4">
                  <p>📍 {project.location} · {project.year}</p>

                  {startDate && (
                    <p>
                      🗓️ {startDate}
                      {finishDate && ` → ${finishDate}`}
                      {project.status && " (Devam Ediyor)"}
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className=" flex justify-end gap-2">
                  <button
                    onClick={() => handleEdit(project)}
                    className="px-3 py-1.5 text-sm rounded-lg bg-yellow-500 text-white hover:bg-yellow-600 transition"
                  >
                    Düzenle
                  </button>
                  <button
                    onClick={() => handleDelete(project.id)}
                    className="px-3 py-1.5 text-sm rounded-lg bg-red-600 text-white hover:bg-red-700 transition"
                  >
                    Sil
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    )}
  </div>
);

};

export default AdminProjeler;
