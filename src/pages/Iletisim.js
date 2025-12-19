import React from "react";

function Iletisim() {
  return (
    <div className="bg-[#1B1F24] text-white min-h-screen">
      {/* HERO */}
      <section className="py-28 text-center px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">İletişim</h1>
        <p className="text-gray-400 max-w-3xl mx-auto text-lg">
          Projelerimiz, iş birlikleri ve tüm sorularınız için bizimle iletişime
          geçebilirsiniz.
        </p>
      </section>

      {/* CONTENT */}
      <section className="py-20 bg-[#121518]">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          {/* FORM */}
          <div className="bg-[#1B1F24] p-8 rounded-xl border border-gray-700">
            <h2 className="text-2xl font-bold mb-6">Bize Ulaşın</h2>

            <form className="space-y-5">
              <input
                type="text"
                placeholder="Ad Soyad"
                className="w-full p-3 rounded bg-[#121518] border border-gray-600 focus:outline-none focus:border-blue-500"
              />

              <input
                type="email"
                placeholder="E-posta"
                className="w-full p-3 rounded bg-[#121518] border border-gray-600 focus:outline-none focus:border-blue-500"
              />

              <input
                type="text"
                placeholder="Konu"
                className="w-full p-3 rounded bg-[#121518] border border-gray-600 focus:outline-none focus:border-blue-500"
              />

              <textarea
                rows="5"
                placeholder="Mesajınız"
                className="w-full p-3 rounded bg-[#121518] border border-gray-600 focus:outline-none focus:border-blue-500"
              />

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 transition py-3 rounded font-semibold"
              >
                Mesaj Gönder
              </button>
            </form>
          </div>

          {/* İLETİŞİM BİLGİLERİ & MAP */}
          <div className="space-y-6">
            {/* INFO */}
            <div className="bg-[#1B1F24] p-8 rounded-xl border border-gray-700">
              <h2 className="text-2xl font-bold mb-4">İletişim Bilgileri</h2>

              <ul className="space-y-3 text-gray-300">
                <li>
                  <strong>Adres:</strong> İstanbul, Türkiye
                </li>
                <li>
                  <strong>Telefon:</strong> +90 555 555 55 55
                </li>
                <li>
                  <strong>E-posta:</strong> info@firmaadi.com
                </li>
                <li>
                  <strong>Çalışma Saatleri:</strong> Hafta içi 09:00 – 18:00
                </li>
              </ul>
            </div>
            <a
              href="https://wa.me/90xxxxxxx?text=Merhaba,%20web%20sitenizden%20ulaşıyorum."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 transition text-white font-semibold py-3 rounded-xl"
            >
              <span className="text-xl">💬</span>
              WhatsApp’tan Yaz
            </a>
            {/* MAP */}
            <a
              href="https://maps.app.goo.gl/7GkkYNyaHsbg3KLq8"
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="relative overflow-hidden rounded-xl border border-gray-700">
                <iframe
                  title="Firma Konumu"
                  src="https://www.google.com/maps?q=40.770732204218405,29.9697853441775&output=embed"
                  className="w-full h-64 grayscale group-hover:grayscale-0 transition"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                  <span className="bg-blue-600 px-6 py-2 rounded-lg text-sm font-semibold">
                    Google Haritalar’da Aç
                  </span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Iletisim;
