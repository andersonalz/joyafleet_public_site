import Home from '../views/Home';
import { createPageMetadata } from './metadata';

export const metadata = createPageMetadata({ title: 'JoyaFleet | Cloud-Based Flight Management Software', description: 'JoyaFleet provides cloud-based Flight Management Software products for flight scheduling, operations, crew management, dispatch workflows, fleet visibility and configurable reporting.', path: '/', });

export default function Page() { return <Home />; }
