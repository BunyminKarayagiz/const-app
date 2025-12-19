import { useNavigate } from "react-router-dom";


function Footer() {
  const navigate = useNavigate();
  return (
    <footer className="bg-[#121518] text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">
        {/* Firma */}
        <div>
          <h2 className="text-white text-xl font-bold mb-4">
            <span className="text-yellow-400">İNŞAAT</span> FİRMASI
          </h2>
          <p className="text-sm leading-relaxed">
            Güvenli, modern ve sürdürülebilir yapılar inşa ederek geleceği
            şekillendiriyoruz.
          </p>
        </div>

        {/* Hızlı Linkler */}
        <div>
          <h3 className="text-white font-semibold mb-4">Hızlı Erişim</h3>
          <ul className="space-y-2 text-sm">
            <li onClick={()=>{navigate("/hakkimizda")}} className="hover:text-yellow-400 cursor-pointer">Hakkımızda</li>
            <li onClick={()=>{navigate("/projeler")}} className="hover:text-yellow-400 cursor-pointer">Projeler</li>
            <li onClick={()=>{navigate("/iletisim")}} className="hover:text-yellow-400 cursor-pointer">İletişim</li>
            <li onClick={()=>{navigate("/privacypolicy")}} className="hover:text-yellow-400 cursor-pointer">KVKK & Çerez Politikası</li>
          </ul>
        </div>

        {/* İletişim */}
        <div>
          <h3 className="text-white font-semibold mb-4">İletişim</h3>
          <p className="text-sm">📍 İstanbul, Türkiye</p>
          <p className="text-sm">📞 +90 555 555 55 55</p>
          <p className="text-sm">✉️ info@insaatfirmasi.com</p>
        </div>
      </div>

      {/* Alt */}
      <div className="border-t border-gray-700 py-4 text-center text-sm">
        © {new Date().getFullYear()} İnşaat Firması. Tüm hakları saklıdır.
      </div>
    </footer>
  );
}

export default Footer;
