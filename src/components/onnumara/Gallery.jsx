"use client";
import { useState } from "react";
import Image from "next/image";

const SCREENS = [
  { key: "02-match", label: "Maç kararı", alt: "Maç ekranında 45. dakikada kontra atak ve iki seçenek", caption: "Top ayağına geldiğinde seçenekleri ve başarı ihtimallerini görürsün. Kararı sen verirsin." },
  { key: "01-home", label: "Maç haftası", alt: "Ana sayfada sıradaki rakip, form ve haftanın hedefleri", caption: "Sıradaki rakibine, hocanın hedeflerine ve seni bekleyen işlere tek ekrandan bak." },
  { key: "03-paper", label: "Gazete", alt: "Gol Gazetesi'nin birinci sayfasında oyuncunun manşeti", caption: "İyi oynadığın haftanın sabahında manşette sen varsın." },
  { key: "04-player", label: "Oyuncu", alt: "Oyuncu ekranında özellikler ve kişilik seçimi", caption: "Hız, şut, pas, dripling, defans, fizik. Neye çalışacağını her hafta sen seçersin." },
  { key: "05-career", label: "Transfer", alt: "Kariyer ekranında seni izleyen kulüpler ve sözleşme", caption: "Seni izleyen kulüpleri ve gözlemci raporlarını takip et, sözleşmeni kendin pazarlık et." },
  { key: "06-store", label: "Koleksiyon", alt: "Mağazada saç modelleri ve destek ürünleri", caption: "Oynayarak kazandığın yıldızlarla oyuncunun görünümünü değiştir." },
];

export default function Gallery() {
  const [i, setI] = useState(0);
  const s = SCREENS[i];
  return (
    <div className="grid gap-10 md:grid-cols-[1fr_minmax(0,330px)] md:items-center">
      <div>
        <p className="on-label">Oyun içinden</p>
        <h2 className="on-h2">Bir maç haftası.</h2>
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Gösterilecek oyun ekranı">
          {SCREENS.map((x, k) => (
            <button key={x.key} type="button" aria-pressed={k === i} onClick={() => setI(k)}
              className={`on-display border-2 px-4 py-2 text-lg tracking-wider transition-colors ${k === i ? "border-[#E7ECE6] bg-[#E7ECE6] text-[#0D1411]" : "border-[#E7ECE6]/30 text-[#E7ECE6] hover:border-[#E7ECE6]"}`}>
              {x.label}
            </button>
          ))}
        </div>
        <p className="mt-8 max-w-md text-lg leading-relaxed text-[#E7ECE6]/80" aria-live="polite">{s.caption}</p>
      </div>
      <figure className="mx-auto w-full max-w-[330px] border-2 border-[#E7ECE6] bg-[#0D1411] p-1.5">
        <Image key={s.key} src={`/onnumara/${s.key}.webp`} alt={s.alt} width={660} height={1434} sizes="330px" className="block h-auto w-full" />
      </figure>
    </div>
  );
}
