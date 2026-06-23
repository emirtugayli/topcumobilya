const stats = [
  { value: '20+', label: 'Yıllık Tecrübe' },
  { value: '500+', label: 'Tamamlanan Proje' },
  { value: '%100', label: 'Özel Ölçü Üretim' },
  { value: '7/24', label: 'WhatsApp Destek' },
];

export default function TrustBar() {
  return (
    <section className="border-b border-ink-900/10 bg-wood-50">
      <div className="container-px grid grid-cols-2 divide-x divide-ink-900/10 py-8 sm:py-10 lg:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="flex flex-col items-center px-2 text-center"
          >
            <span className="font-display text-3xl font-bold text-ink-900 sm:text-4xl lg:text-[2.75rem]">
              {s.value}
            </span>
            <span className="mt-1 text-xs font-medium uppercase tracking-wider text-ink-600 sm:text-sm">
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
