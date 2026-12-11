import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import Gallery from "@/components/onnumara/Gallery";

const TITLE = "On Numara: Futbol Kariyeri";
const DESCRIPTION = "16 yaşında ilk sözleşmeni imzala. Maçta kararı sen ver, golü sen at, transferini kendin pazarlık et. On Numara yakında iPhone ve iPad'de.";

export const metadata = {
  title: `${TITLE} – Futbolcu Kariyer Simülasyonu`,
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}/onnumara` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${siteConfig.url}/onnumara`, type: "website", images: [{ url: "/onnumara/poster.webp", width: 720, height: 1280, alt: TITLE }] },
};

const FACTS = [["10", "ülke"], ["20", "lig"], ["372", "kulüp"]];
const CHAPTERS = [
  ["Kararı sen ver.", "Ceza sahasında top ayağında: sert mi vuracaksın, plase mi, yoksa pas mı? Her seçeneğin başarı ihtimali oyuncunun özelliklerine göre hesaplanır."],
  ["Manşete çık.", "Maçtan sonra gazeteler yazar, tribün sosyal medyada konuşur, gözlemciler rapor tutar. İyi hafta da kötü hafta da peşini bırakmaz."],
  ["Kariyeri sen yönet.", "Gelen teklifte maaşı, süreyi ve kadrodaki rolünü tart. Futbolu bıraktığında teknik direktör olarak kulübeye geç."],
];

export default function OnNumaraPage() {
  return (
    <main className="pt-28 md:pt-36">
      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 md:grid-cols-[1fr_minmax(0,300px)] md:items-center">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/onnumara/ikon.png" alt="" width={56} height={56} className="border-2 border-[#E7ECE6]" priority />
            <p className="on-label">Futbolcu kariyer simülasyonu</p>
          </div>
          <h1 className="on-display mt-6 text-[clamp(3.4rem,11vw,7.5rem)] leading-[1.08]">
            Bu forma<br /><span className="on-plate"><span>senin.</span></span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#E7ECE6]/80">
            16 yaşında ilk sözleşmeni imzala. Hafta içi neye çalışacağına, maç günü top ayağına geldiğinde ne yapacağına sen karar ver.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <span className="on-display border-2 border-[#37A150] bg-[#37A150] px-6 py-3 text-xl tracking-wider text-[#0D1411]">Yakında App Store’da</span>
            <a href="#ekranlar" className="on-display border-2 border-[#E7ECE6] px-6 py-3 text-xl tracking-wider hover:bg-[#E7ECE6] hover:text-[#0D1411]">Oyunu keşfet</a>
          </div>
          <p className="mt-5 text-sm text-[#E7ECE6]/60">iPhone ve iPad · Türkçe, İngilizce, Almanca, İspanyolca</p>
        </div>
        <div className="mx-auto w-full max-w-[300px] border-2 border-[#E7ECE6] bg-black p-1.5">
          <video className="block h-auto w-full" src="/onnumara/tanitim.mp4" poster="/onnumara/poster.webp" width={720} height={1280} controls playsInline preload="none" aria-label="On Numara tanıtım videosu" />
        </div>
      </section>

      <section className="on-rule border-b-2 border-[#E7ECE6]" aria-label="Oyunun kapsamı">
        <dl className="mx-auto grid max-w-6xl grid-cols-3 px-6">
          {FACTS.map(([n, l]) => (
            <div key={l} className="flex flex-col-reverse py-6 md:flex-row-reverse md:items-baseline md:justify-end md:gap-3">
              <dt className="on-label !text-[#E7ECE6]/70">{l}</dt>
              <dd className="on-display text-5xl text-[#37A150] md:text-6xl">{n}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="ekranlar" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-24">
        <Gallery />
      </section>

      <section className="on-rule">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="on-label">Sahada ve saha dışında</p>
          <h2 className="on-h2">Son düdükten sonra da sürer.</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {CHAPTERS.map(([h, p]) => (
              <article key={h} className="border-t-2 border-[#37A150] pt-5">
                <h3 className="on-display text-3xl leading-[1.15]">{h}</h3>
                <p className="mt-3 leading-relaxed text-[#E7ECE6]/80">{p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="on-rule bg-[#E7ECE6] text-[#0D1411]">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2">
          <div>
            <h2 className="on-h2 !mt-0">Yakında App Store’da.</h2>
            <p className="mt-4 max-w-md leading-relaxed">
              Tek oyunculu futbol kariyeri. Ücretsiz indirilir, hesap gerektirmez ve çevrimdışı oynanır. Reklam içerir ve isteğe bağlı uygulama içi satın almalar sunar; maçın içinde reklam yoktur.
            </p>
          </div>
          <div id="destek" className="scroll-mt-28">
            <h2 className="on-display text-3xl">Destek</h2>
            <p className="mt-4 leading-relaxed">
              Soru, hata bildirimi ve satın alma sorunları için yaz:{" "}
              <a className="font-semibold underline" href={`mailto:${siteConfig.contact.email}?subject=On%20Numara`}>{siteConfig.contact.email}</a>
            </p>
            <p className="mt-3 leading-relaxed">
              Bir satın alma görünmüyorsa Mağaza → Kalıcı sekmesinin altındaki “Satın alımları geri yükle” düğmesini dene. İadeler Apple üzerinden yapılır:{" "}
              <a className="font-semibold underline" href="https://reportaproblem.apple.com" rel="noopener noreferrer" target="_blank">reportaproblem.apple.com</a>
            </p>
            <p className="mt-6">
              <Link className="on-display border-2 border-[#0D1411] px-5 py-2.5 text-lg tracking-wider hover:bg-[#0D1411] hover:text-[#E7ECE6]" href="/onnumara/gizlilik">Gizlilik politikası</Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
