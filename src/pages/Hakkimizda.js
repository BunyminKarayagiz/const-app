import React from "react";

function Hakkimizda() {
  return (
    <div className="bg-[#1B1F24] text-white min-h-screen">
      {/* HERO */}
      <section className="py-28 text-center px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Hakkımızda</h1>
        <p className="text-gray-400 max-w-3xl mx-auto text-lg">
          Güven, kalite ve sürdürülebilirlik anlayışıyla modern yaşam alanları
          inşa ediyoruz.
        </p>
      </section>

      {/* ŞİRKET TANIMI */}
      <section className="py-20 bg-[#121518]">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Biz Kimiz?</h2>
            <p className="text-gray-300 leading-relaxed">
              Firmamız, inşaat sektöründe yenilikçi yaklaşımı, güçlü teknik
              altyapısı ve müşteri odaklı çalışma prensibiyle faaliyet
              göstermektedir. Kurulduğumuz günden bu yana; konut, ticari yapılar
              ve özel projelerde kaliteli, güvenli ve estetik çözümler üretmeyi
              hedefliyoruz.
            </p>
            <p className="text-gray-300 leading-relaxed mt-4">
              Her projede sadece yapılar değil, aynı zamanda uzun ömürlü yaşam
              alanları inşa ediyor; bulunduğumuz çevreye değer katıyoruz.
            </p>
          </div>

          <div className="bg-[#1B1F24] p-8 rounded-xl border border-gray-700">
            <ul className="space-y-4 text-gray-300">
              <li>✔ 10+ Yıllık Sektör Tecrübesi</li>
              <li>✔ Uzman Mühendis ve Mimari Kadro</li>
              <li>✔ Zamanında ve Güvenli Teslim</li>
              <li>✔ Modern ve Sürdürülebilir Yapılar</li>
            </ul>
          </div>
        </div>
      </section>

      {/* VİZYON & MİSYON */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div className="bg-[#121518] p-8 rounded-xl border border-gray-700">
            <h3 className="text-2xl font-bold mb-4">Vizyonumuz</h3>
            <p className="text-gray-300 leading-relaxed">
              İnşaat sektöründe güvenilirliği, yenilikçi çözümleri ve yüksek
              kalite standartlarıyla örnek gösterilen; modern şehirleşmeye katkı
              sağlayan öncü bir marka olmak.
            </p>
          </div>

          <div className="bg-[#121518] p-8 rounded-xl border border-gray-700">
            <h3 className="text-2xl font-bold mb-4">Misyonumuz</h3>
            <p className="text-gray-300 leading-relaxed">
              Müşterilerimizin beklentilerini aşan, güvenli, estetik ve
              sürdürülebilir yapılar inşa ederek; yaşam kalitesini artıran
              projeler üretmek ve her aşamada şeffaf, dürüst bir hizmet sunmak.
            </p>
          </div>
        </div>
      </section>

      {/* DEĞERLER */}
      <section className="py-20 bg-[#121518]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-12 text-center">Değerlerimiz</h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-[#1B1F24] p-6 rounded-xl border border-gray-700 text-center">
              <h4 className="font-semibold mb-2">Güven</h4>
              <p className="text-sm text-gray-400">
                Her projede şeffaf ve dürüst yaklaşım.
              </p>
            </div>

            <div className="bg-[#1B1F24] p-6 rounded-xl border border-gray-700 text-center">
              <h4 className="font-semibold mb-2">Kalite</h4>
              <p className="text-sm text-gray-400">
                En yüksek malzeme ve işçilik standartları.
              </p>
            </div>

            <div className="bg-[#1B1F24] p-6 rounded-xl border border-gray-700 text-center">
              <h4 className="font-semibold mb-2">Sürdürülebilirlik</h4>
              <p className="text-sm text-gray-400">
                Çevreye duyarlı ve uzun ömürlü yapılar.
              </p>
            </div>

            <div className="bg-[#1B1F24] p-6 rounded-xl border border-gray-700 text-center">
              <h4 className="font-semibold mb-2">Yenilikçilik</h4>
              <p className="text-sm text-gray-400">
                Modern teknolojilerle geleceği inşa etmek.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center px-6">
        <h2 className="text-3xl font-bold mb-4">
          Geleceği Birlikte İnşa Edelim
        </h2>
        <p className="text-gray-400 mb-8">
          Projelerimiz ve iş birlikleri hakkında daha fazla bilgi almak için
          bizimle iletişime geçin.
        </p>
        <a
          href="/iletisim"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg transition"
        >
          İletişime Geç
        </a>
      </section>
    </div>
  );
}

export default Hakkimizda;
