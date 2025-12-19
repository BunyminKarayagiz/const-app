function PrivacyPolicy() {
  return (
    <section className="bg-[#121518] text-white py-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-6 space-y-10">

        <h1 className="text-4xl font-bold text-center">
          KVKK & Çerez Politikası
        </h1>

        {/* KVKK */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Kişisel Verilerin Korunması</h2>
          <p className="text-gray-400 leading-relaxed">
            Şirketimiz, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”)
            kapsamında kişisel verilerinizi hukuka uygun şekilde işlemekte ve
            korumaktadır.
          </p>
        </div>

        {/* Veri Türleri */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">İşlenen Kişisel Veriler</h3>
          <ul className="list-disc list-inside text-gray-400 space-y-2">
            <li>Ad, Soyad</li>
            <li>E-posta adresi</li>
            <li>Telefon numarası</li>
            <li>IP ve kullanım bilgileri</li>
          </ul>
        </div>

        {/* Amaç */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">Veri İşleme Amaçları</h3>
          <p className="text-gray-400">
            Kişisel verileriniz; iletişim süreçlerinin yürütülmesi, talep ve
            şikayetlerin değerlendirilmesi, hizmet kalitesinin artırılması
            amaçlarıyla işlenmektedir.
          </p>
        </div>

        {/* Haklar */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">Haklarınız</h3>
          <p className="text-gray-400">
            KVKK’nın 11. maddesi uyarınca kişisel verilerinize ilişkin bilgi
            talep etme, düzeltme, silme ve işlenmesine itiraz etme haklarına
            sahipsiniz.
          </p>
        </div>

        {/* Çerezler */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Çerez (Cookie) Politikası</h2>
          <p className="text-gray-400 leading-relaxed">
            Web sitemizde kullanıcı deneyimini geliştirmek amacıyla çerezler
            kullanılmaktadır. Çerezler, tarayıcınız aracılığıyla saklanan küçük
            veri dosyalarıdır.
          </p>

          <ul className="list-disc list-inside text-gray-400 space-y-2">
            <li>Zorunlu Çerezler</li>
            <li>Analitik Çerezler</li>
            <li>Performans Çerezleri</li>
          </ul>
        </div>

        {/* Footer */}
        <p className="text-sm text-gray-500 pt-10 text-center">
          Son güncelleme: {new Date().getFullYear()}
        </p>
      </div>
    </section>
  );
}

export default PrivacyPolicy;
