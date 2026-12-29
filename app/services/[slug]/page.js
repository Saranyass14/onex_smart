import { services } from '../../content';
import ServiceView from '../../service-view';
export function generateStaticParams() { return services.map((s) => ({ slug: s.slug })); }
export default async function ServicePage({ params }) { const { slug } = await params; return <ServiceView slug={slug} />; }
