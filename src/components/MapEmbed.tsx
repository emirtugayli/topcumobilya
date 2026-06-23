import { MAPS_EMBED_SRC, site } from '@/lib/site';

export default function MapEmbed({ className = '' }: { className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-ink-900/10 ${className}`}>
      <iframe
        src={MAPS_EMBED_SRC}
        title={`${site.name} - ${site.address.full} harita konumu`}
        width="100%"
        height="100%"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="h-full min-h-[280px] w-full border-0"
      />
    </div>
  );
}
