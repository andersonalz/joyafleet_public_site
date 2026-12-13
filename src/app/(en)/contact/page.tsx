import Contact from '../../../views/Contact';
import type { ContactIntent, ContactModule } from '../../../components/ContactForm';
import { createManagedPageMetadata } from '../../metadata';
import { CONTACT_CONTENT } from '../../../content/contact';
import { publishedPage } from '../../../content/page-publication';

export async function generateMetadata() {
  const { title, description } = await publishedPage('/contact', 'en', CONTACT_CONTENT);
  return createManagedPageMetadata({ title, description, path: '/contact' });
}
const intents = new Set<ContactIntent>(['demo', 'trial', 'customization', 'general']);
const modules = new Set<ContactModule>(['flight-scheduling', 'operations-dispatch', 'crew-management-ftl', 'fleet-maintenance', 'reporting-analytics', 'integrations']);
type PageProps = { searchParams: Promise<{ intent?: string | string[]; module?: string | string[] }> };
const firstValue = (value: string | string[] | undefined) => Array.isArray(value) ? value[0] : value;
export default async function Page({ searchParams }: PageProps) {
  const [values, document] = await Promise.all([searchParams, publishedPage('/contact', 'en', CONTACT_CONTENT)]);
  const intent = firstValue(values.intent);
  const module = firstValue(values.module);
  return <Contact document={document} initialIntent={intent && intents.has(intent as ContactIntent) ? intent as ContactIntent : 'general'}
    initialModule={module && modules.has(module as ContactModule) ? module as ContactModule : ''} />;
}
