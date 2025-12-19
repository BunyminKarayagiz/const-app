import { useState, useEffect } from "react";
import { db, Timestamp } from "../../services/firebase";
import { collection, addDoc, doc, updateDoc } from "firebase/firestore";
import { uploadImageToCloudinary } from "../../services/cloudinary";

const AdminAddProject = ({
  fetchProjects,
  editProject,
  setShowAdd,
  setEditProject,
}) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [files, setFiles] = useState([]);
  const [images, setImages] = useState([]);
  const [mainImageIndex, setMainImageIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Yeni alanlar
  const [startDate, setStartDate] = useState("");
  const [finishDate, setFinishDate] = useState("");
  const [status, setStatus] = useState(false); // boolean

  useEffect(() => {
    if (editProject) {
      setTitle(editProject.title);
      setDescription(editProject.description);
      setLocation(editProject.location);
      setImages(editProject.images || []);
      setMainImageIndex(0);
      setFiles([]);
      setStartDate(
        editProject.start_date
          ? editProject.start_date.toDate().toISOString().split("T")[0]
          : ""
      );
      setFinishDate(
        editProject.finish_date
          ? editProject.finish_date.toDate().toISOString().split("T")[0]
          : ""
      );
      setStatus(editProject.status || false);
    } else {
      setTitle("");
      setDescription("");
      setLocation("");
      setImages([]);
      setFiles([]);
      setMainImageIndex(0);
      setStartDate("");
      setFinishDate("");
      setStatus(false);
    }
  }, [editProject]);

  const handleFileChange = (e) => {
    setFiles(e.target.files);
  };

  const handleSetMain = (index) => {
    setMainImageIndex(index);
    showTemporaryMessage("Ana resim değiştirildi!");
  };

  const showTemporaryMessage = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    let allImages = [...images];

    if (files.length > 0) {
      const uploadPromises = Array.from(files).map((file, index) =>
        uploadImageToCloudinary(file, editProject?.id || "new", index)
      );
      const urls = await Promise.all(uploadPromises);
      allImages = [...allImages, ...urls];
    }

    if (mainImageIndex !== 0 && allImages.length > 1) {
      const temp = allImages[0];
      allImages[0] = allImages[mainImageIndex];
      allImages[mainImageIndex] = temp;
    }

    // Firestore timestamp olarak gönder
    const projectData = {
      title,
      description,
      location,
      images: allImages,
      start_date: startDate ? Timestamp.fromDate(new Date(startDate)) : null,
      finish_date: finishDate ? Timestamp.fromDate(new Date(finishDate)) : null,
      status,
    };

    try {
      if (editProject) {
        const projectRef = doc(db, "projects", editProject.id);
        await updateDoc(projectRef, projectData);
        showTemporaryMessage("Proje güncellendi!");
      } else {
        await addDoc(collection(db, "projects"), projectData);
        showTemporaryMessage("Proje eklendi!");
      }

      fetchProjects();
      setShowAdd(false);
      setEditProject(null);
    } catch (error) {
      console.error("Hata oluştu:", error);
      showTemporaryMessage("Bir hata oluştu!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded shadow mb-4 relative"
    >
      {message && (
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded shadow z-50">
          {message}
        </div>
      )}

      <h3 className="text-lg font-bold mb-2">
        {editProject ? "Projeyi Düzenle" : "Yeni Proje Ekle"}
      </h3>

      <input
        type="text"
        placeholder="Başlık"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-2 w-full mb-2 rounded"
      />
      <textarea
        placeholder="Açıklama"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border p-2 w-full mb-2 rounded"
      />
      <input
        type="text"
        placeholder="Konum"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className="border p-2 w-full mb-2 rounded"
      />

      {/* Yeni alanlar */}
      <div className="flex gap-2 mb-2">
        <div className="flex flex-col">
          <label className="text-sm font-medium">Başlangıç Tarihi</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="border p-2 rounded"
          />
        </div>
        {status ? null : (<div className="flex flex-col">
          <label className="text-sm font-medium">Bitiş Tarihi</label>
          <input
            type="date"
            value={finishDate}
            onChange={(e) => setFinishDate(e.target.value)}
            className="border p-2 rounded"
            disabled={status} // <-- status true ise input kilitlenir
          />
        </div>)}
        <div className="flex items-end">
          <label className="flex items-center gap-1 text-sm font-medium">
            <input
              type="checkbox"
              checked={status}
              onChange={(e) => setStatus(e.target.checked)}
              className="accent-blue-600"
            />
            Aktif
          </label>
        </div>
      </div>

      <input
        type="file"
        multiple
        onChange={handleFileChange}
        className="border p-2 w-full mb-2 rounded"
      />

      {images.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {images.map((img, index) => (
            <div key={index} className="relative">
              <img
                src={img}
                alt={`project-${index}`}
                className={`w-24 h-24 object-cover rounded border ${
                  index === 0 ? "border-blue-500" : ""
                }`}
              />
              {index !== 0 && (
                <button
                  type="button"
                  onClick={() => handleSetMain(index)}
                  className="absolute bottom-1 left-1 bg-blue-600 text-white text-xs px-1 rounded hover:bg-blue-700"
                >
                  Set as Main
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 mt-4"
      >
        {loading ? "Yükleniyor..." : editProject ? "Güncelle" : "Ekle"}
      </button>
    </form>
  );
};

export default AdminAddProject;
