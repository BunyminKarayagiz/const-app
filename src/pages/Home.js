import { useEffect, useState } from "react";
// import { getProjects } from "../services/projectService"; // Firestore için hazır
import ProjectsSlider from "../components/ProjectsSlider";
import { collection, getDocs, query } from "firebase/firestore";
import { db } from "../services/firebase";

function Home() {
  const [projects, setProjects] = useState([]);

  // Şimdilik dummy data (Firestore bağlayınca kaldır)
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const q = query(
          collection(db, "projects"),
        );

        const snapshot = await getDocs(q);

        const projectsData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
          image: doc.data().images?.[0] || null, // slider için kapak
        }));

        setProjects(projectsData);
      } catch (error) {
        console.error("Projeler çekilirken hata:", error);
      }
    };

    fetchProjects();
  }, []);

  return (
    <div className="text-white">
      {/* HERO */}
      <section className="bg-[#1B1F24]">
        <div className="max-w-7xl mx-auto px-6 py-28 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Güvenli ve Modern Yapılar
          </h1>
          <p className="text-gray-300 max-w-3xl mx-auto text-lg">
            Yılların tecrübesiyle, kaliteli ve sürdürülebilir projeler üreterek
            geleceği inşa ediyoruz.
          </p>
        </div>
      </section>

      {/* HAKKIMIZDA */}
      <section className="bg-[#121518] py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Biz Kimiz?</h2>
            <p className="text-gray-400 leading-relaxed">
              İnşaat sektöründe güven, kalite ve müşteri memnuniyetini ön planda
              tutan firmamız; konut, ticari ve özel projelerde modern çözümler
              sunmaktadır.
            </p>
          </div>

          <div className="bg-[#1B1F24] p-8 rounded-xl border border-gray-700">
            <ul className="space-y-4 text-gray-300">
              <li>✔ 10+ Yıllık Tecrübe</li>
              <li>✔ Modern Mimari</li>
              <li>✔ Zamanında Teslim</li>
              <li>✔ Sürdürülebilir Yapılar</li>
            </ul>
          </div>
        </div>
      </section>

      {/* PROJELER */}
      <section className="bg-[#1B1F24] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-10 text-center">
            Öne Çıkan Projelerimiz
          </h2>

          <ProjectsSlider projects={projects} />
        </div>
      </section>
    </div>
  );
}

export default Home;
