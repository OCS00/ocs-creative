/* eslint-disable react/no-unescaped-entities */
import { siteConfig } from "@/config/site";

const LAST_UPDATED = "5 Aralık 2026";
const CONTACT_EMAIL = "ocscreative.tr@gmail.com";

export const metadata = {
  title: "On Numara: Futbol Kariyeri – Gizlilik Politikası",
  description: "On Numara: Futbol Kariyeri mobil oyununun gizlilik politikası / Privacy Policy.",
  alternates: {
    canonical: `${siteConfig.url}/onnumara/gizlilik`,
  },
  robots: { index: true, follow: true },
};

function Section({ title, children }) {
  return (
    <section className="space-y-3">
      <h3 className="text-lg font-bold text-white border-l-2 border-indigo-500 pl-3">{title}</h3>
      {children}
    </section>
  );
}

export default function OnNumaraPrivacyPage() {
  return (
    <main className="min-h-screen bg-[#020202] pt-32 pb-24 px-6">
      <div className="max-w-3xl mx-auto space-y-16 text-gray-300 leading-relaxed text-sm md:text-base font-light">
        {/* TÜRKÇE */}
        <article className="space-y-8">
          <div className="border-b border-white/10 pb-4">
            <h1 className="text-3xl font-bold text-white mb-1">On Numara: Futbol Kariyeri – Gizlilik Politikası</h1>
            <p className="text-xs text-gray-500 uppercase tracking-widest">Son güncelleme: {LAST_UPDATED}</p>
          </div>

          <p>
            Bu gizlilik politikası, Onur Cem Şahin (OCS Creative) tarafından geliştirilen <strong>On Numara: Futbol Kariyeri</strong> ("Uygulama") mobil oyununu kullanırken bilgilerinizin nasıl ele alındığını açıklar.
          </p>

          <Section title="1. Topladığımız Veriler">
            <p>
              Uygulama hesap oluşturmanızı istemez ve <strong>adınız, e-posta adresiniz, konumunuz veya rehberiniz gibi kişisel verilerinizi toplamaz.</strong> Oyun ilerlemeniz (kariyer, takım ve ayar bilgileri) yalnızca cihazınızda yerel olarak saklanır ve geliştiriciye gönderilmez.
            </p>
          </Section>

          <Section title="2. Apple Tarafından Sağlanan Veriler">
            <p>
              Uygulamayı TestFlight veya App Store üzerinden kullandığınızda Apple, çökme raporları ve anonim kullanım istatistikleri gibi bilgileri sizin cihaz ayarlarınızdaki izinlere bağlı olarak geliştiriciyle paylaşabilir. TestFlight üzerinden gönderdiğiniz geri bildirimler ve ekran görüntüleri de geliştiriciye iletilir. Bu veriler Apple'ın gizlilik politikasına tabidir ve yalnızca uygulamadaki hataları gidermek için kullanılır.
            </p>
          </Section>

          <Section title="3. Üçüncü Taraflar">
            <p>
              Uygulama kişisel verilerinizi üçüncü taraflarla paylaşmaz veya satmaz. Gelecekte reklam, analitik veya uygulama içi satın alma gibi üçüncü taraf hizmetler eklenirse bu politika güncellenecektir.
            </p>
          </Section>

          <Section title="4. Çocukların Gizliliği">
            <p>
              Uygulama kişisel veri toplamadığı için 13 yaş altındaki çocuklardan da bilerek kişisel veri toplanmaz.
            </p>
          </Section>

          <Section title="5. Verilerinizin Silinmesi">
            <p>
              Cihazınızda saklanan tüm oyun verileri, uygulamayı cihazınızdan silerek kalıcı olarak kaldırılabilir.
            </p>
          </Section>

          <Section title="6. Değişiklikler">
            <p>
              Bu politika zaman zaman güncellenebilir. Güncel sürüm her zaman bu sayfada yayımlanır ve en üstteki tarih değiştirilir.
            </p>
          </Section>

          <Section title="7. İletişim">
            <p>
              Sorularınız için: <a className="text-indigo-400 underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
          </Section>
        </article>

        {/* ENGLISH */}
        <article className="space-y-8 border-t border-white/10 pt-12">
          <div className="border-b border-white/10 pb-4">
            <h2 className="text-2xl font-bold text-white mb-1">On Numara: Football Career – Privacy Policy</h2>
            <p className="text-xs text-gray-500 uppercase tracking-widest">Last updated: December 5, 2026</p>
          </div>

          <p>
            This privacy policy explains how information is handled when you use <strong>On Numara: Futbol Kariyeri</strong> (the "App"), developed by Onur Cem Şahin (OCS Creative).
          </p>

          <Section title="1. Information We Collect">
            <p>
              The App does not require an account and <strong>does not collect personal data</strong> such as your name, email address, location or contacts. Your game progress (career, team and settings) is stored locally on your device only and is not sent to the developer.
            </p>
          </Section>

          <Section title="2. Information Provided by Apple">
            <p>
              When you use the App through TestFlight or the App Store, Apple may share crash reports and anonymous usage statistics with the developer, depending on your device settings. Feedback and screenshots you submit through TestFlight are also shared with the developer. This information is governed by Apple's privacy policy and is used only to fix bugs.
            </p>
          </Section>

          <Section title="3. Third Parties">
            <p>
              The App does not share or sell personal data to third parties. If third-party services such as advertising, analytics or in-app purchases are added in the future, this policy will be updated.
            </p>
          </Section>

          <Section title="4. Children's Privacy">
            <p>
              Because the App does not collect personal data, it does not knowingly collect personal data from children under 13.
            </p>
          </Section>

          <Section title="5. Deleting Your Data">
            <p>
              All game data stored on your device can be permanently removed by deleting the App.
            </p>
          </Section>

          <Section title="6. Changes">
            <p>
              This policy may be updated from time to time. The current version is always published on this page with the date above updated.
            </p>
          </Section>

          <Section title="7. Contact">
            <p>
              Questions: <a className="text-indigo-400 underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
          </Section>
        </article>
      </div>
    </main>
  );
}
