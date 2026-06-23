import { site } from '@/lib/site';
import { MapPinIcon } from '@/components/icons';
import SectionHeading from '@/components/SectionHeading';

export default function ServiceAreas() {
  return (
    <section className="section bg-wood-800 text-white">
      <div className="container-px">
        <SectionHeading
          eyebrow="Hizmet Bölgelerimiz"
          title="İstanbul Avrupa Yakası’nın Yanındayız"
          description="Avcılar merkez atölyemizden çevre ilçelere keşif, üretim ve montaj hizmeti veriyoruz."
          light
        />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {site.areas.map((area) => (
            <div
              key={area}
              className="flex items-center gap-2 rounded-lg bg-white/5 px-4 py-3.5 ring-1 ring-white/10"
            >
              <MapPinIcon className="h-4 w-4 shrink-0 text-gold-light" />
              <span className="text-sm font-medium">{area}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-white/60">
          Bölgenizi listede göremiyor musunuz? Bizi arayın, İstanbul genelinde
          değerlendirme yapıyoruz.
        </p>
      </div>
    </section>
  );
}
