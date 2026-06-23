import Image from 'next/image';
import SectionHeading from '@/components/SectionHeading';
import {
  MedalIcon,
  RulerIcon,
  HandshakeIcon,
  ShieldIcon,
  ClockIcon,
  ToolsIcon,
} from '@/components/icons';

const reasons = [
  {
    icon: MedalIcon,
    title: '20+ Yıllık Tecrübe',
    text: '2005’ten bu yana Avcılar ve çevresinde yüzlerce projeye imza attık. Tecrübe her detayda kendini gösterir.',
  },
  {
    icon: RulerIcon,
    title: 'Özel Ölçü Üretim',
    text: 'Hazır kalıp yok. Her dolap, kapı ve mobilya mekânınızın santimine göre tasarlanır ve üretilir.',
  },
  {
    icon: HandshakeIcon,
    title: 'Tek Elden Yönetim',
    text: 'Mobilyadan tadilata kadar tüm süreç tek firma. Farklı ustalarla uğraşmadan tek muhatapla çalışırsınız.',
  },
  {
    icon: ShieldIcon,
    title: 'Kaliteli Malzeme',
    text: 'Suya ve neme dayanıklı birinci sınıf malzeme, kaliteli kulp ve ray sistemleri; uzun ömürlü sonuç.',
  },
  {
    icon: ClockIcon,
    title: 'Zamanında Teslim',
    text: 'Söz verdiğimiz tarihte teslim ederiz. Planlı çalışma ile işinizi sürüncemede bırakmayız.',
  },
  {
    icon: ToolsIcon,
    title: 'Titiz İşçilik',
    text: 'Keşiften montaja kadar her aşamada detaylara önem veririz. İş bitince temiz ve kusursuz teslim.',
  },
];

export default function WhyUs() {
  return (
    <section className="section bg-ink-900">
      <div className="container-px">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Sol: görsel */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                <Image
                  src="/images/projeler/proje-7.jpeg"
                  alt="Avcılar özel ölçü aynalı gardırop imalatı - Topcu Mobilya işçiliği"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              {/* Tecrübe rozeti */}
              <div className="absolute -bottom-5 -right-3 rounded-xl bg-gold px-5 py-4 text-ink-900 shadow-card-lg sm:-right-5">
                <span className="block font-display text-3xl font-bold leading-none">
                  2005
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Kuruluş
                </span>
              </div>
            </div>
          </div>

          {/* Sağ: nedenler */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Neden Topcu Mobilya?"
              title="Güven, Kalite ve Tecrübe"
              description="Yaşam alanınızı emanet edeceğiniz firmayı seçerken işçilik kadar güven de önemlidir."
              align="left"
              light
            />
            <div className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {reasons.map((r) => (
                <div key={r.title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/5 text-gold-light ring-1 ring-white/10">
                    <r.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-white">{r.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/60">
                      {r.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
