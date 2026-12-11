import Link from "next/link";
import { siteConfig } from "@/config/site";

const EMAIL = siteConfig.contact.email;

export const metadata = {
  title: "On Numara: Futbol Kariyeri – Gizlilik Politikası",
  description: "On Numara: Futbol Kariyeri mobil oyununun gizlilik politikası / Privacy Policy.",
  alternates: { canonical: `${siteConfig.url}/onnumara/gizlilik` },
  robots: { index: true, follow: true },
};

const TR = {
  lang: "tr",
  title: "On Numara: Futbol Kariyeri – Gizlilik Politikası",
  updated: "Son güncelleme: 11 Aralık 2026",
  intro: "Bu politika, Onur Cem Şahin (OCS Creative) tarafından geliştirilen On Numara: Futbol Kariyeri (“Uygulama”) mobil oyununu kullanırken hangi bilgilerin işlendiğini, hangilerinin işlenmediğini ve haklarınızı açıklar.",
  summaryTitle: "Kısaca",
  summary: [
    "Hesap açmazsınız. Adınızı, e-posta adresinizi, konumunuzu, rehberinizi ya da fotoğraflarınızı istemeyiz.",
    "Kariyer kaydınız ve ayarlarınız yalnızca cihazınızda durur; bize gönderilmez.",
    "Uygulama içi satın almalar Apple üzerinden yapılır. Kart ve ödeme bilgileriniz bize ulaşmaz.",
    "Uygulama Google AdMob ile reklam gösterir. Kişiselleştirilmiş reklam yalnızca siz izin verirseniz gösterilir.",
  ],
  sections: [
    ["1. Veri sorumlusu", [
      "Veri sorumlusu Onur Cem Şahin’dir (OCS Creative, İstanbul / Türkiye). Bu politikayla ilgili her konuda aşağıdaki iletişim adresine yazabilirsiniz.",
    ]],
    ["2. Cihazınızda saklanan veriler", [
      "Oyuncunuza verdiğiniz ad, kariyer ilerlemeniz, ayarlarınız, kazandığınız yıldızlar ve satın aldığınız ürünlerin kaydı cihazınızdaki uygulama deposunda tutulur. Bu veriler bize ya da başka bir sunucuya gönderilmez.",
      "Ana ekran ve kilit ekranı widget’ı, sıradaki maç gibi bilgileri uygulamayla aynı cihaz içinde paylaşılan bir alandan okur; bu bilgi de cihazdan çıkmaz.",
      "Cihazınızı iCloud ya da bilgisayar ile yedekliyorsanız uygulama verileri de o yedeğe girer. Yedekler Apple’ın koşullarına tabidir.",
    ]],
    ["3. Uygulama içi satın almalar", [
      "Uygulama ücretsizdir ve isteğe bağlı uygulama içi satın almalar sunar (kalıcı ürünler ve yıldız paketleri). Ödeme, Apple’ın App Store altyapısı ile Apple Kimliğiniz üzerinden yapılır.",
      "Kart numaranız, fatura adresiniz ve Apple Kimliğiniz bize iletilmez. Uygulama Apple’dan yalnızca satın almanın gerçekleştiğini gösteren işlem bilgisini (ürün kimliği ve işlem numarası) alır; bu bilgi, ürünü bir kez teslim etmek ve “Satın alımları geri yükle” ile geri getirmek için cihazınızda saklanır.",
      "Apple, geliştiricilere kişisel kimlik içermeyen toplu satış raporları sunar. İade talepleri Apple tarafından sonuçlandırılır.",
    ]],
    ["4. Reklamlar ve takip", [
      "Uygulama, Google’ın AdMob hizmetiyle (Google Ireland Limited / Google LLC) iki tür reklam gösterir: mağazada kendi isteğinizle izleyip karşılığında yıldız kazandığınız ödüllü reklam ve biten bir maçtan çıkarken zaman zaman gösterilen tam ekran reklam. Maç sırasında reklam gösterilmez. Kalıcı bir ürün satın almış oyunculara maç arası reklam gösterilmez.",
      "Reklamı göstermek, aynı reklamın sıklığını sınırlamak, sahte tıklamaları önlemek ve reklamın performansını ölçmek için Google şu verileri işler: cihaz tanımlayıcıları (izin verirseniz reklam kimliği, IDFA), IP adresiniz ve ondan türetilen yaklaşık konum, cihaz ve uygulama bilgileri (model, işletim sistemi, dil), reklamla etkileşiminiz ve tanılama verileri. Bu veriler doğrudan Google’a gider; biz görmeyiz ve saklamayız. Google bunları kendi politikasına göre işler: policies.google.com/technologies/partner-sites",
      "Reklamlar ilk kez başlatılırken iOS sizden “izleme” izni ister. İzin vermezseniz reklam kimliğiniz okunmaz ve size kişiselleştirilmemiş reklam gösterilir; oyun aynı şekilde çalışır. Kararınızı iPhone Ayarlar → Gizlilik ve Güvenlik → İzleme bölümünden dilediğiniz an değiştirebilirsiniz.",
      "Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre’de reklamlardan önce Google’ın onay formu gösterilir; onay vermeden kişisel veriye dayalı reklam sunulmaz. Verdiğiniz onayı uygulamada Ayarlar → “Reklam gizlilik tercihleri” ile değiştirebilir ya da geri alabilirsiniz.",
      "Reklam içerikleri genel izleyiciye uygun düzeyle (ebeveyn rehberliği, PG) sınırlandırılmıştır. Oyunun içinde geçen sponsorluk ve reklam çekimi gibi öğeler kurgunun parçasıdır; gerçek reklam değildir.",
    ]],
    ["5. Game Center", [
      "Bu sürümde Game Center sıralama tabloları etkin değildir ve Game Center’a hiçbir veri gönderilmez. Tablolar etkinleştirildiğinde isteğe bağlı olacaktır: Game Center’a giriş yaptıysanız günlük senaryo puanınız ve galibiyet seriniz Game Center takma adınızla birlikte Apple’a gönderilir ve tablolarda diğer oyunculara görünür. Bu veriler Apple’ın gizlilik politikasına tabidir; Game Center’ı cihaz ayarlarından kapatabilirsiniz.",
    ]],
    ["6. Bildirimler", [
      "Uygulama yalnızca cihazınızda planlanan yerel hatırlatmalar gönderir; anlık bildirim (push) sunucusu kullanmaz ve bildirim için bize bir cihaz kimliği ulaşmaz. İzin, bildirimleri Ayarlar’dan açtığınızda istenir ve dilediğiniz an geri alınabilir.",
    ]],
    ["7. Anonim kullanım sayaçları", [
      "Uygulamada, varsayılan olarak kapalı olan isteğe bağlı bir “kullanım paylaşımı” seçeneği bulunabilir. Bu sürümde sayaç sunucusu etkin değildir ve hiçbir kullanım verisi gönderilmez.",
      "Seçenek etkinleştirilirse ve siz açarsanız yalnızca üç olayın adı sayılır: oturum başlangıcı, günün senaryosunun tamamlanması ve kazanılması. Olayla birlikte ad, cihaz kimliği, kariyer bilgisi ya da reklam kimliği gönderilmez; sunucu IP adresi saklamaz ve yalnızca gün, olay türü ve toplam sayıyı tutar.",
    ]],
    ["8. Bize yazdığınızda", [
      "Uygulamadaki geri bildirim bağlantısı kendi e-posta uygulamanızı açar. Bize e-posta gönderirseniz e-posta adresinizi ve yazdıklarınızı yalnızca size yanıt vermek ve sorunu çözmek için kullanırız; talep kapandıktan sonra en geç 12 ay içinde sileriz.",
    ]],
    ["9. Apple’ın bizimle paylaştıkları", [
      "Cihaz ayarlarınızda “Uygulama Geliştiricilerle Paylaş” açıksa Apple, çökme kayıtlarını ve kimliksiz kullanım istatistiklerini bizimle paylaşabilir. TestFlight üzerinden gönderdiğiniz geri bildirim ve ekran görüntüleri de bize ulaşır. Bunları yalnızca hataları gidermek için kullanırız.",
    ]],
    ["10. Paylaşım ve aktarım", [
      "Kişisel verilerinizi satmayız ve kiralamayız. Uygulama yalnızca yukarıda sayılan Apple hizmetlerine ve reklamlar için Google’a veri gönderir. Google bu verileri Türkiye ve bulunduğunuz ülke dışındaki sunucularda (Amerika Birleşik Devletleri dahil) işleyebilir.",
    ]],
    ["11. Saklama ve silme", [
      "Cihazdaki tüm oyun verileri, uygulamayı sildiğinizde kalıcı olarak silinir. Bizde tutulan bir hesabınız olmadığı için ayrıca silinecek bir kayıt yoktur. Game Center verilerinizi Apple Kimliği ayarlarınızdan yönetebilirsiniz.",
    ]],
    ["12. Çocuklar", [
      "Uygulama 13 yaşından küçük çocuklara yönelik değildir ve onlardan bilerek kişisel veri toplanmaz. Uygulama içi satın almalar gerçek para ile yapılır; ebeveynler cihazdaki Ekran Süresi ayarlarından satın almaları kapatabilir ya da “Satın Almadan Önce Sor” özelliğini kullanabilir.",
    ]],
    ["13. Haklarınız", [
      "6698 sayılı Kişisel Verilerin Korunması Kanunu’nun 11. maddesi ve uygulanabildiği ölçüde Avrupa Birliği Genel Veri Koruma Tüzüğü (GDPR) kapsamında; hakkınızda veri işlenip işlenmediğini öğrenme, işlenen veriye erişme, düzeltilmesini ya da silinmesini isteme ve işlemeye itiraz etme haklarına sahipsiniz. Talebinizi aşağıdaki adrese iletebilirsiniz; en geç 30 gün içinde yanıtlarız. Ayrıca Kişisel Verileri Koruma Kurulu’na ya da bulunduğunuz ülkenin veri koruma kurumuna şikâyette bulunabilirsiniz.",
    ]],
    ["14. Değişiklikler", [
      "Uygulamaya yeni bir veri akışı eklenirse (örneğin reklam ya da analitik) bu politika, değişiklik yayımlanmadan önce güncellenir. Güncel sürüm her zaman bu sayfadadır ve en üstteki tarih değişir.",
    ]],
  ],
  contactTitle: "15. İletişim",
  contact: "Sorularınız ve talepleriniz için:",
};

const EN = {
  lang: "en",
  title: "On Numara: Football Career – Privacy Policy",
  updated: "Last updated: 11 December 2026",
  intro: "This policy explains what information is and is not processed when you use the mobile game On Numara: Futbol Kariyeri (the “App”), developed by Onur Cem Şahin (OCS Creative), and what your rights are.",
  summaryTitle: "In short",
  summary: [
    "There is no account. We do not ask for your name, email address, location, contacts or photos.",
    "Your career save and settings stay on your device and are not sent to us.",
    "In-app purchases are handled by Apple. Your card and payment details never reach us.",
    "The App shows ads through Google AdMob. Personalised ads are shown only if you allow it.",
  ],
  sections: [
    ["1. Data controller", [
      "The data controller is Onur Cem Şahin (OCS Creative, Istanbul, Türkiye). You can write to the contact address below about anything in this policy.",
    ]],
    ["2. Data stored on your device", [
      "The name you give your player, your career progress, settings, earned stars and the record of products you bought are kept in the App’s storage on your device. They are not sent to us or to any other server.",
      "The Home Screen and Lock Screen widget reads items such as your next match from an area shared with the App on the same device; that information does not leave the device either.",
      "If you back up your device to iCloud or a computer, the App’s data is part of that backup, which is subject to Apple’s terms.",
    ]],
    ["3. In-app purchases", [
      "The App is free and offers optional in-app purchases (permanent products and star packs). Payment is made with your Apple Account through Apple’s App Store.",
      "Your card number, billing address and Apple Account are not shared with us. The App receives from Apple only the transaction information showing that a purchase took place (product identifier and transaction number); it is stored on your device to deliver the product once and to bring it back with “Restore purchases”.",
      "Apple gives developers aggregate sales reports that contain no personal identity. Refund requests are decided by Apple.",
    ]],
    ["4. Advertising and tracking", [
      "The App shows two kinds of ads through Google’s AdMob service (Google Ireland Limited / Google LLC): a rewarded ad that you choose to watch in the store in return for stars, and a full-screen ad shown now and then on the way out of a finished match. No ads are shown during a match. Players who have bought a permanent product see no ads between matches.",
      "To show the ad, limit how often the same ad appears, prevent fraudulent clicks and measure ad performance, Google processes: device identifiers (the advertising identifier, IDFA, if you allow it), your IP address and an approximate location derived from it, device and app information (model, operating system, language), your interaction with the ad, and diagnostic data. This data goes directly to Google; we do not see or store it. Google processes it under its own policy: policies.google.com/technologies/partner-sites",
      "When ads are first started, iOS asks for your permission to “track”. If you decline, your advertising identifier is not read and you are shown non-personalised ads; the game works the same. You can change your decision at any time in iPhone Settings → Privacy & Security → Tracking.",
      "In the European Economic Area, the United Kingdom and Switzerland, Google’s consent form is shown before any ad; no ads based on personal data are served without your consent. You can change or withdraw your consent in the App under Settings → “Ad privacy choices”.",
      "Ad content is limited to a level suitable for general audiences (parental guidance, PG). Sponsorship deals and commercial shoots that appear inside the game are part of the fiction, not real advertising.",
    ]],
    ["5. Game Center", [
      "Game Center leaderboards are not active in this version and no data is sent to Game Center. When they are enabled they will be optional: if you are signed in to Game Center, your daily scenario score and your winning streak are sent to Apple together with your Game Center nickname and are visible to other players on the leaderboards. This data is governed by Apple’s privacy policy; you can turn Game Center off in your device settings.",
    ]],
    ["6. Notifications", [
      "The App only sends local reminders scheduled on your device; it uses no push server and no device identifier reaches us for notifications. Permission is requested when you turn notifications on in Settings and can be withdrawn at any time.",
    ]],
    ["7. Anonymous usage counters", [
      "The App may include an optional “share usage” setting that is off by default. In this version the counting server is not active and no usage data is sent.",
      "If the setting becomes available and you turn it on, only the names of three events are counted: a session start, and completing and winning the daily scenario. No name, device identifier, career information or advertising identifier is sent with the event; the server does not store IP addresses and keeps only the day, the event type and a total.",
    ]],
    ["8. When you write to us", [
      "The feedback link in the App opens your own mail app. If you email us, we use your email address and what you wrote only to reply and resolve the issue, and delete them within 12 months after the request is closed.",
    ]],
    ["9. What Apple shares with us", [
      "If “Share With App Developers” is on in your device settings, Apple may share crash logs and usage statistics without identity with us. Feedback and screenshots you send through TestFlight also reach us. We use these only to fix bugs.",
    ]],
    ["10. Sharing and transfers", [
      "We do not sell or rent your personal data. The App sends data only to the Apple services listed above and, for ads, to Google. Google may process this data on servers outside your country, including in the United States.",
    ]],
    ["11. Retention and deletion", [
      "All game data on your device is permanently removed when you delete the App. Because you have no account with us, there is no further record to delete. You can manage your Game Center data in your Apple Account settings.",
    ]],
    ["12. Children", [
      "The App is not directed to children under 13 and does not knowingly collect personal data from them. In-app purchases use real money; parents can turn purchases off in Screen Time settings or use “Ask to Buy”.",
    ]],
    ["13. Your rights", [
      "Under Article 11 of Turkish Law No. 6698 on the Protection of Personal Data (KVKK) and, where it applies, the EU General Data Protection Regulation (GDPR), you have the right to learn whether data about you is processed, to access it, to have it corrected or erased, and to object to processing. Send your request to the address below and we will reply within 30 days. You may also lodge a complaint with the Turkish Personal Data Protection Board or the data protection authority of your country.",
    ]],
    ["14. Changes", [
      "If a new data flow is added to the App (for example advertising or analytics), this policy is updated before the change is released. The current version is always on this page, with the date at the top changed.",
    ]],
  ],
  contactTitle: "15. Contact",
  contact: "Questions and requests:",
};

function Policy({ d, first }) {
  const H = first ? "h1" : "h2";
  return (
    <article lang={d.lang} className={first ? "" : "mt-20 border-t-2 border-[#E7ECE6] pt-16"}>
      <H className="on-display text-[clamp(2.2rem,6vw,3.6rem)] leading-[1.12]">{d.title}</H>
      <p className="on-label mt-3">{d.updated}</p>
      <p className="mt-8 leading-relaxed text-[#E7ECE6]/85">{d.intro}</p>
      <section className="mt-8 border-2 border-[#37A150] p-5 md:p-6">
        <h3 className="on-display text-2xl text-[#37A150]">{d.summaryTitle}</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          {d.summary.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </section>
      {d.sections.map(([t, ps]) => (
        <section key={t} className="mt-10">
          <h3 className="on-display border-t-2 border-[#E7ECE6]/25 pt-4 text-2xl">{t}</h3>
          {ps.map((p) => <p key={p} className="mt-3 leading-relaxed text-[#E7ECE6]/85">{p}</p>)}
        </section>
      ))}
      <section className="mt-10">
        <h3 className="on-display border-t-2 border-[#E7ECE6]/25 pt-4 text-2xl">{d.contactTitle}</h3>
        <p className="mt-3 leading-relaxed text-[#E7ECE6]/85">
          {d.contact} <a className="font-semibold text-[#37A150] underline" href={`mailto:${EMAIL}?subject=On%20Numara`}>{EMAIL}</a>
        </p>
      </section>
    </article>
  );
}

export default function OnNumaraPrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 pb-24 pt-32 md:pt-40">
      <p className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link href="/onnumara" className="on-label underline">← On Numara</Link>
        <a href="#english" className="on-label underline">English</a>
      </p>
      <Policy d={TR} first />
      <div id="english" className="scroll-mt-28"><Policy d={EN} /></div>
    </main>
  );
}
