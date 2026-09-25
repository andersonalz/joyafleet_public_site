import Platform from '../../views/Platform';
import { createPageMetadata } from '../metadata';

export const metadata = createPageMetadata({ title: 'JoyaFleet Platform | Flight Management Software for Aviation Operations', description: 'Explore JoyaFleet, a cloud-based Flight Management Software platform connecting flight scheduling, flight operations, dispatch workflows, crew management, fleet visibility, reporting and aviation integrations.', path: '/products' });

export default function Page() { return <Platform />; }
