import Image from 'next/image';
import Link from 'next/link';
import type { Service } from '@/lib/services';
import { servicePath } from '@/lib/services';
import { img } from '@/lib/images';

export default function ServiceCard({ s, cityName }: { s: Service; cityName?: string }) {
  return (
    <Link href={servicePath(s.slug)} className={`svc-card svc-${s.category}`}>
      <div className="svc-img">
        <Image src={img(s.image)} alt={s.imageAlt} fill sizes="(max-width: 760px) 100vw, 33vw" />
        <span className={`pill pill-${s.category === 'water' ? 'blue' : 'green'}`}>{s.category === 'water' ? 'Water Damage' : 'Mold'}</span>
      </div>
      <div className="svc-body">
        <h3>{cityName ? `${s.name} In ${cityName}` : s.name}</h3>
        <p>{s.short}</p>
        <span className="card-link">Learn More</span>
      </div>
    </Link>
  );
}
