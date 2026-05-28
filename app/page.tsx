"use client";
import { useState } from "react";
import {
  Snowflake, WashingMachine, UtensilsCrossed, Wind, Flame, Wrench,
  Phone, MessageCircle, MapPin, Clock, Zap, BadgeDollarSign,
  UserCheck, ShieldCheck, MapPinned, Menu, X,
} from "lucide-react";

const PHONE = "05555555555";
const WA_LINK = `https://wa.me/90${PHONE.replace(/^0/, "")}`;
const TEL_LINK = `tel:${PHONE}`;

const services = [
  { icon: Snowflake, title: "Buzdolabı Servisi", desc: "Tüm marka ve model buzdolabı arıza tespiti ve onarımı.", color: "border-blue-400" },
  { icon: WashingMachine, title: "Çamaşır Makinesi", desc: "Yıkama, sıkma, kapı contası ve elektronik arızalar.", color: "border-indigo-400" },
  { icon: UtensilsCrossed, title: "Bulaşık Makinesi", desc: "Su almama, yıkamama, program hatası onarımları.", color: "border-cyan-400" },
  { icon: Wind, title: "Klima Servisi", desc: "Montaj, bakım, gaz dolumu ve arıza onarımı.", color: "border-sky-400" },
  { icon: Flame, title: "Kombi / Soğutma", desc: "Kombi bakımı, soğutma sistemleri kurulum ve onarım.", color: "border-orange-400" },
  { icon: Wrench, title: "Yedek Parça", desc: "Orijinal ve uyumlu yedek parça tedariki ve montajı.", color: "border-gray-400" },
];

const brands = [
  "Arçelik","Beko","Bosch","Siemens","Samsung","LG",
  "Vestel","Profilo","Altus","Ariston","Hoover","Amana",
  "Franke","Gaggenau","Hotpoint","Indesit","Miele","Regal",
  "Sharp","Smeg","Teka","Grundig",
];

const stats = [
  { icon: UserCheck, value: "500+", label: "Mutlu Müşteri" },
  { icon: Zap, value: "Aynı Gün", label: "Servis" },
  { icon: BadgeDollarSign, value: "Uygun", label: "Fiyat Garantisi" },
  { icon: ShieldCheck, value: "2 Yıl", label: "İşçilik Garantisi" },
  { icon: MapPinned, value: "Malatya", label: "Geneli Servis" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-gray-800">

      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/90 border-b border-gray-100 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            <span className="text-xl font-black text-blue-700 tracking-tight">MALATYA SOĞUTMA</span>
            <span className="block text-xs text-gray-500 leading-none">Teknik Servis Hizmeti</span>
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 rounded-lg hover:bg-gray-100 transition" aria-label="Menü">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {menuOpen && (
          <div className="bg-white border-t border-gray-100 px-4 py-3 flex flex-col gap-1">
            {["Hizmetler","Markalar","Neden Biz","İletişim"].map(item => (
              <a key={item} href={`#${item.toLowerCase().replace(" ","")}`}
                onClick={() => setMenuOpen(false)}
                className="py-2 px-3 rounded-lg hover:bg-blue-50 hover:text-blue-700 transition text-sm font-medium">
                {item}
              </a>
            ))}
          </div>
        )}
      </header>

      <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-300 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 py-16 md:py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 text-white text-xs font-semibold px-3 py-1.5 rounded-full mb-5">
            ⭐ Malatya&apos;nın Güvenilir Teknik Servisi
          </div>
          <h1 className="text-3xl md:text-5xl font-black leading-tight mb-4">
            Malatya Beyaz Eşya<br />ve Soğutma Servisi
          </h1>
          <p className="text-blue-100 text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Arçelik, Beko, Bosch, Siemens, Vestel, Samsung, LG ve tüm marka beyaz eşyalarınız için profesyonel teknik servis hizmeti.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={TEL_LINK} className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 font-bold px-7 py-3.5 rounded-xl shadow-lg hover:bg-blue-50 transition">
              <Phone size={18} /> Hemen Ara
            </a>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-green-500 text-white font-bold px-7 py-3.5 rounded-xl shadow-lg hover:bg-green-400 transition">
              <MessageCircle size={18} /> WhatsApp&apos;tan Yaz
            </a>
          </div>
        </div>
      </section>

      <section id="hizmetler" className="py-14 md:py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-2">Hizmetlerimiz</h2>
            <p className="text-gray-500 text-sm md:text-base">Her marka ve model için uzman teknik servis.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {services.map((s) => (
              <div key={s.title} className={`bg-white rounded-2xl p-5 shadow-sm border-l-4 ${s.color} hover:shadow-md transition group`}>
                <s.icon size={28} className="text-blue-600 mb-3" />
                <h3 className="font-bold text-gray-900 mb-1 group-hover:text-blue-700 transition">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="markalar" className="py-14 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-2">Hizmet Verdiğimiz Markalar</h2>
            <p className="text-gray-500 text-sm md:text-base">Tüm marka beyaz eşyalarınız için özel servis hizmeti sunuyoruz.</p>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {brands.map((b) => (
              <div key={b} className="bg-gray-50 border border-gray-100 rounded-xl py-3 px-2 text-center text-sm font-semibold text-gray-700 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 transition cursor-default">
                {b}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-blue-700">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-2">Neden Biz?</h2>
            <p className="text-blue-200 text-sm md:text-base">Binlerce müşterinin tercihi olmanın nedenleri.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-white/10 backdrop-blur rounded-2xl p-5 text-center border border-white/10 hover:bg-white/20 transition">
                <s.icon size={28} className="text-blue-200 mx-auto mb-2" />
                <div className="text-2xl font-black text-white">{s.value}</div>
                <div className="text-blue-200 text-xs mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="iletisim" className="py-14 md:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-2">İletişim</h2>
            <p className="text-gray-500 text-sm md:text-base">Bizimle iletişime geçin, en kısa sürede dönelim.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center"><Phone size={18} className="text-blue-600" /></div>
                <div><div className="text-xs text-gray-400">Telefon</div><a href={TEL_LINK} className="font-bold text-blue-700 hover:underline">{PHONE}</a></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center"><MessageCircle size={18} className="text-green-600" /></div>
                <div><div className="text-xs text-gray-400">WhatsApp</div><a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="font-bold text-green-600 hover:underline">WhatsApp&apos;tan Yaz</a></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center"><MapPin size={18} className="text-red-500" /></div>
                <div><div className="text-xs text-gray-400">Konum</div><span className="font-semibold">Malatya / Merkez</span></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center"><Clock size={18} className="text-yellow-600" /></div>
                <div><div className="text-xs text-gray-400">Çalışma Saatleri</div><span className="font-semibold">08:00 – 20:00 (Her gün)</span></div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4 text-sm">Hızlı İletişim Formu</h3>
              <div className="flex flex-col gap-3">
                <input disabled placeholder="Adınız Soyadınız" className="border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 text-gray-400 cursor-not-allowed" />
                <input disabled placeholder="Telefon Numaranız" className="border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 text-gray-400 cursor-not-allowed" />
                <textarea disabled placeholder="Sorununuzu kısaca yazın..." rows={3} className="border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 text-gray-400 cursor-not-allowed resize-none" />
                <button disabled className="bg-blue-200 text-blue-400 font-bold py-3 rounded-xl text-sm cursor-not-allowed">Gönder (Demo)</button>
                <p className="text-xs text-gray-400 text-center">Form aktif değil — telefon veya WhatsApp kullanın.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 text-center py-8 text-xs">
        <div className="font-black text-white text-base mb-1">Malatya Soğutma Teknik Servis</div>
        <div className="mb-3">Malatya / Merkez &nbsp;|&nbsp; {PHONE}</div>
        <div className="text-gray-600">© {new Date().getFullYear()} Tüm hakları saklıdır.</div>
      </footer>

      <div className="fixed bottom-5 right-4 flex flex-col gap-3 z-50">
        <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
          className="w-14 h-14 bg-green-500 hover:bg-green-400 text-white rounded-full shadow-xl flex items-center justify-center transition hover:scale-110"
          aria-label="WhatsApp">
          <MessageCircle size={24} />
        </a>
        <a href={TEL_LINK}
          className="w-14 h-14 bg-blue-600 hover:bg-blue-500 text-white rounded-full shadow-xl flex items-center justify-center transition hover:scale-110"
          aria-label="Ara">
          <Phone size={24} />
        </a>
      </div>
    </div>
  );
}
