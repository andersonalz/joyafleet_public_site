import Contact from '../../views/Contact';
import type { ContactIntent, ContactModule } from '../../components/ContactForm';
import { createPageMetadata } from '../metadata';
export const metadata = createPageMetadata({ title: 'Contact Joya Fleet | Aviation Operations Products', description: 'Contact Joya Fleet to discuss connected flight-operations workflows, products demonstrations, customization and implementation options.', path: '/contact', });
const intents = new Set<ContactIntent>(['demo', 'trial', 'customization', 'general']);
const modules = new Set<ContactModule>(['flight-scheduling', 'operations-dispatch', 'crew-management-ftl', 'fleet-maintenance', 'reporting-analytics', 'integrations']);
type PageProps = { searchParams: Promise<{ intent?: string | string[]; module?: string | string[] }> };
const firstValue = (value: string | string[] | undefined) => Array.isArray(value) ? value[0] : value;
export default async function Page({ searchParams }: PageProps) { const values = await searchParams; const intent = firstValue(values.intent); const module = firstValue(values.module); return <Contact initialIntent={intent && intents.has(intent as ContactIntent) ? intent as ContactIntent : 'general'} initialModule={module && modules.has(module as ContactModule) ? module as ContactModule : ''} />; }
